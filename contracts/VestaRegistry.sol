// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "./VestaWallet.sol";

/**
 * @title  VestaRegistry
 * @notice Registers agent wallets. Maps agent address to principal address.
 *         Each registered agent gets a dedicated VestaWallet contract.
 */
contract VestaRegistry {
    // ─── State ──────────────────────────────────────────────────────────────

    /// @dev agentAddress → VestaWallet contract address
    mapping(address => address) public agentWallets;

    /// @dev agentAddress → principalAddress
    mapping(address => address) public principals;

    /// @dev total registered count
    uint256 public totalAgents;

    // ─── Events ─────────────────────────────────────────────────────────────

    event AgentRegistered(
        address indexed agentAddress,
        address indexed principalAddress,
        address walletAddress
    );

    event AgentDeregistered(address indexed agentAddress);

    // ─── Errors ─────────────────────────────────────────────────────────────

    error AlreadyRegistered(address agentAddress);
    error NotRegistered(address agentAddress);
    error Unauthorized();

    // ─── Functions ──────────────────────────────────────────────────────────

    /**
     * @notice Register a new agent wallet.
     * @param  agentAddress     The agent's EOA or smart account address.
     * @param  principalAddress The human principal who controls this agent.
     * @return walletAddress    The address of the deployed VestaWallet.
     */
    function registerAgent(
        address agentAddress,
        address principalAddress
    ) external returns (address walletAddress) {
        if (agentWallets[agentAddress] != address(0)) {
            revert AlreadyRegistered(agentAddress);
        }

        VestaWallet wallet = new VestaWallet(agentAddress, principalAddress);
        walletAddress = address(wallet);

        agentWallets[agentAddress] = walletAddress;
        principals[agentAddress]   = principalAddress;
        totalAgents++;

        emit AgentRegistered(agentAddress, principalAddress, walletAddress);
    }

    /**
     * @notice Deregister an agent. Only callable by the principal.
     */
    function deregisterAgent(address agentAddress) external {
        if (agentWallets[agentAddress] == address(0)) revert NotRegistered(agentAddress);
        if (principals[agentAddress] != msg.sender) revert Unauthorized();

        delete agentWallets[agentAddress];
        delete principals[agentAddress];
        totalAgents--;

        emit AgentDeregistered(agentAddress);
    }

    /**
     * @notice Returns the VestaWallet address for an agent.
     */
    function getWallet(address agentAddress) external view returns (address) {
        return agentWallets[agentAddress];
    }

    /**
     * @notice Returns the principal address for an agent.
     */
    function getPrincipal(address agentAddress) external view returns (address) {
        return principals[agentAddress];
    }
}
