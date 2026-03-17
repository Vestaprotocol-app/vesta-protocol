// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/**
 * @title  VestaBudget
 * @notice Budget enforcement layer for Vesta agent wallets.
 *         Principals define spending limits per token per time window.
 */
contract VestaBudget {
    // ─── Structs ────────────────────────────────────────────────────────────

    struct Budget {
        address agent;
        address token;
        string  name;
        uint256 amount;        // total allowed per window
        uint256 used;          // spent in current window
        uint256 windowSeconds; // rolling window size
        uint256 windowStart;   // when current window started
        address principal;
        bool    active;
    }

    // ─── State ──────────────────────────────────────────────────────────────

    uint256 public nextBudgetId = 1;
    mapping(uint256 => Budget) public budgets;

    /// @dev agentAddress → list of budget IDs
    mapping(address => uint256[]) public agentBudgets;

    // ─── Events ─────────────────────────────────────────────────────────────

    event BudgetCreated(
        uint256 indexed budgetId,
        address indexed agent,
        address indexed token,
        uint256 amount,
        uint256 windowSeconds
    );

    event BudgetUsed(uint256 indexed budgetId, uint256 used, uint256 remaining);
    event BudgetExceeded(uint256 indexed budgetId, uint256 requested);
    event BudgetReset(uint256 indexed budgetId, uint256 timestamp);
    event BudgetRevoked(uint256 indexed budgetId);

    // ─── Errors ─────────────────────────────────────────────────────────────

    error NotPrincipal(uint256 budgetId);
    error BudgetNotFound(uint256 budgetId);
    error BudgetInactive(uint256 budgetId);

    // ─── Functions ──────────────────────────────────────────────────────────

    /**
     * @notice Create a new budget for an agent. Callable by principal.
     */
    function createBudget(
        address agent,
        string calldata name,
        address token,
        uint256 amount,
        uint256 windowSeconds
    ) external returns (uint256 budgetId) {
        budgetId = nextBudgetId++;

        budgets[budgetId] = Budget({
            agent:         agent,
            token:         token,
            name:          name,
            amount:        amount,
            used:          0,
            windowSeconds: windowSeconds,
            windowStart:   block.timestamp,
            principal:     msg.sender,
            active:        true
        });

        agentBudgets[agent].push(budgetId);

        emit BudgetCreated(budgetId, agent, token, amount, windowSeconds);
    }

    /**
     * @notice Check whether an agent can spend `amount` of `token`.
     *         Auto-resets window if expired.
     */
    function checkBudget(
        address agent,
        address token,
        uint256 amount
    ) external returns (bool allowed) {
        uint256[] storage ids = agentBudgets[agent];
        allowed = true;

        for (uint256 i = 0; i < ids.length; i++) {
            Budget storage b = budgets[ids[i]];
            if (!b.active || b.token != token) continue;

            // Reset if window expired
            if (block.timestamp >= b.windowStart + b.windowSeconds) {
                b.used = 0;
                b.windowStart = block.timestamp;
                emit BudgetReset(ids[i], block.timestamp);
            }

            if (b.used + amount > b.amount) {
                emit BudgetExceeded(ids[i], amount);
                allowed = false;
                return allowed;
            }

            b.used += amount;
            emit BudgetUsed(ids[i], b.used, b.amount - b.used);
        }
    }

    /**
     * @notice Read-only version — does not modify state or reset windows.
     */
    function checkBudgetView(
        address agent,
        address token,
        uint256 amount
    ) external view returns (bool allowed) {
        uint256[] storage ids = agentBudgets[agent];
        allowed = true;

        for (uint256 i = 0; i < ids.length; i++) {
            Budget storage b = budgets[ids[i]];
            if (!b.active || b.token != token) continue;

            uint256 currentUsed = b.used;
            if (block.timestamp >= b.windowStart + b.windowSeconds) {
                currentUsed = 0; // would reset
            }

            if (currentUsed + amount > b.amount) {
                allowed = false;
                return allowed;
            }
        }
    }

    /**
     * @notice Get usage for a specific budget.
     */
    function getUsage(uint256 budgetId) external view returns (uint256 used, uint256 total) {
        Budget storage b = budgets[budgetId];
        if (!b.active) revert BudgetInactive(budgetId);
        return (b.used, b.amount);
    }

    /**
     * @notice Manually reset a budget window. Principal only.
     */
    function resetBudget(uint256 budgetId) external {
        Budget storage b = budgets[budgetId];
        if (!b.active) revert BudgetInactive(budgetId);
        if (b.principal != msg.sender) revert NotPrincipal(budgetId);

        b.used = 0;
        b.windowStart = block.timestamp;
        emit BudgetReset(budgetId, block.timestamp);
    }

    /**
     * @notice Revoke a budget. Principal only.
     */
    function revokeBudget(uint256 budgetId) external {
        Budget storage b = budgets[budgetId];
        if (!b.active) revert BudgetInactive(budgetId);
        if (b.principal != msg.sender) revert NotPrincipal(budgetId);

        b.active = false;
        emit BudgetRevoked(budgetId);
    }

    /**
     * @notice List all budget IDs for an agent.
     */
    function getAgentBudgets(address agent) external view returns (uint256[] memory) {
        return agentBudgets[agent];
    }
}
