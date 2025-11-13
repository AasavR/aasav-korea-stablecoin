// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "@openzeppelin/contracts/security/ReentrancyGuard.sol";

contract StableEscrow is ReentrancyGuard {
    address public admin;
    uint public escrowCount;

    struct Escrow {
        address payer;
        address payee;
        address token; // ERC20 token address
        uint256 amount;
        bool released;
        uint256 createdAt;
    }

    mapping(uint => Escrow) public escrows;

    event EscrowCreated(uint indexed id, address indexed payer, address indexed payee, address token, uint256 amount, uint256 timestamp);
    event EscrowReleased(uint indexed id, address indexed by, uint256 timestamp);
    event EscrowRefunded(uint indexed id, address indexed by, uint256 timestamp);
    event EscrowDisputed(uint indexed id, address indexed by, string reason, uint256 timestamp);

    constructor() {
        admin = msg.sender;
    }

    function createEscrow(address payee, address token, uint256 amount) external returns (uint) {
        require(amount > 0, "amount>0");
        escrowCount++;
        escrows[escrowCount] = Escrow(msg.sender, payee, token, amount, false, block.timestamp);
        require(IERC20(token).transferFrom(msg.sender, address(this), amount), "transfer failed");
        emit EscrowCreated(escrowCount, msg.sender, payee, token, amount, block.timestamp);
        return escrowCount;
    }

    function release(uint id) external nonReentrant {
        Escrow storage e = escrows[id];
        require(!e.released, "already released");
        require(msg.sender == e.payer || msg.sender == admin, "only payer or admin");
        e.released = true;
        require(IERC20(e.token).transfer(e.payee, e.amount), "transfer out failed");
        emit EscrowReleased(id, msg.sender, block.timestamp);
    }

    function refund(uint id) external nonReentrant {
        Escrow storage e = escrows[id];
        require(!e.released, "already released");
        require(msg.sender == e.payee || msg.sender == admin, "only payee or admin");
        e.released = true;
        require(IERC20(e.token).transfer(e.payer, e.amount), "refund failed");
        emit EscrowRefunded(id, msg.sender, block.timestamp);
    }

    // Simple dispute logging — resolution must be off-chain or admin-decided
    function dispute(uint id, string calldata reason) external {
        Escrow storage e = escrows[id];
        require(!e.released, "already released");
        require(msg.sender == e.payer || msg.sender == e.payee, "only parties");
        emit EscrowDisputed(id, msg.sender, reason, block.timestamp);
    }
}
