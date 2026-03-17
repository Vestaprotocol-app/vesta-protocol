// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol";
import "@openzeppelin/contracts/utils/ReentrancyGuard.sol";

/**
 * @title  VestaWallet
 * @notice Per-agent wallet contract. Holds funds, enforces permissions,
 *         and handles inter-agent transfers.
 */
contract VestaWallet is ReentrancyGuard {
    using SafeERC20 for IERC20;

    // ─── State ──────────────────────────────────────────────────────────────

    address public immutable agentAddress;
    address public immutable principalAddress;

    /// @dev token address (address(0) = ETH) → balance
    mapping(address => uint256) private balances;

    /// @dev action hash → Permission
    struct Permission {
        uint256 value;   // limit amount (0 = no limit if allow=true)
        bool    allow;
        bool    set;
    }
    mapping(bytes32 => Permission) public permissions;

    // ─── Events ─────────────────────────────────────────────────────────────

    event Deposit(address indexed token, uint256 amount, address indexed from);
    event Withdrawal(address indexed token, uint256 amount, address indexed to);
    event Transfer(address indexed toAgent, address indexed token, uint256 amount);
    event PermissionSet(bytes32 indexed action, uint256 value, bool allow);

    // ─── Errors ─────────────────────────────────────────────────────────────

    error OnlyPrincipal();
    error OnlyAgentOrPrincipal();
    error InsufficientBalance(uint256 requested, uint256 available);
    error PermissionDenied(bytes32 action);
    error ExceedsLimit(bytes32 action, uint256 requested, uint256 limit);

    // ─── Modifiers ──────────────────────────────────────────────────────────

    modifier onlyPrincipal() {
        if (msg.sender != principalAddress) revert OnlyPrincipal();
        _;
    }

    modifier onlyAuthorized() {
        if (msg.sender != agentAddress && msg.sender != principalAddress)
            revert OnlyAgentOrPrincipal();
        _;
    }

    // ─── Constructor ────────────────────────────────────────────────────────

    constructor(address _agentAddress, address _principalAddress) {
        agentAddress    = _agentAddress;
        principalAddress = _principalAddress;
    }

    // ─── Receive ETH ────────────────────────────────────────────────────────

    receive() external payable {
        balances[address(0)] += msg.value;
        emit Deposit(address(0), msg.value, msg.sender);
    }

    // ─── Deposit ────────────────────────────────────────────────────────────

    /**
     * @notice Deposit ERC-20 tokens. Caller must approve this contract first.
     *         For ETH deposits, send directly (uses receive()).
     */
    function deposit(address token, uint256 amount) external nonReentrant {
        require(token != address(0), "Use ETH receive for native");
        IERC20(token).safeTransferFrom(msg.sender, address(this), amount);
        balances[token] += amount;
        emit Deposit(token, amount, msg.sender);
    }

    // ─── Withdraw ───────────────────────────────────────────────────────────

    /**
     * @notice Withdraw tokens. Principal only.
     */
    function withdraw(address token, uint256 amount) external onlyPrincipal nonReentrant {
        uint256 bal = balances[token];
        if (bal < amount) revert InsufficientBalance(amount, bal);
        balances[token] -= amount;

        if (token == address(0)) {
            (bool ok,) = principalAddress.call{value: amount}("");
            require(ok, "ETH transfer failed");
        } else {
            IERC20(token).safeTransfer(principalAddress, amount);
        }

        emit Withdrawal(token, amount, principalAddress);
    }

    // ─── Transfer ───────────────────────────────────────────────────────────

    /**
     * @notice Transfer tokens to another agent wallet. Checks budget.
     */
    function transfer(
        address toAgentWallet,
        address token,
        uint256 amount
    ) external onlyAuthorized nonReentrant {
        bytes32 action = keccak256(abi.encodePacked("TRANSFER", token));
        _checkPermission(action, amount);

        uint256 bal = balances[token];
        if (bal < amount) revert InsufficientBalance(amount, bal);
        balances[token] -= amount;

        if (token == address(0)) {
            (bool ok,) = toAgentWallet.call{value: amount}("");
            require(ok, "ETH transfer failed");
        } else {
            IERC20(token).safeTransfer(toAgentWallet, amount);
        }

        emit Transfer(toAgentWallet, token, amount);
    }

    // ─── Permissions ────────────────────────────────────────────────────────

    /**
     * @notice Set a permission rule. Principal only.
     * @param  action  bytes32 identifier for the action
     * @param  value   limit amount (0 = unlimited if allow=true)
     * @param  allow   true = allowed (with optional limit), false = denied
     */
    function setPermission(
        bytes32 action,
        uint256 value,
        bool allow
    ) external onlyPrincipal {
        permissions[action] = Permission({ value: value, allow: allow, set: true });
        emit PermissionSet(action, value, allow);
    }

    // ─── View ───────────────────────────────────────────────────────────────

    function getBalance(address token) external view returns (uint256) {
        return balances[token];
    }

    // ─── Internal ───────────────────────────────────────────────────────────

    function _checkPermission(bytes32 action, uint256 amount) internal view {
        Permission memory p = permissions[action];
        if (!p.set) return; // no rule = allow by default

        if (!p.allow) revert PermissionDenied(action);

        if (p.value > 0 && amount > p.value) {
            revert ExceedsLimit(action, amount, p.value);
        }
    }
}
