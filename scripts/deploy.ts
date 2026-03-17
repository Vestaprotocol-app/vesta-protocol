/**
 * Vesta Protocol — Deployment Script
 *
 * Deploys VestaRegistry, VestaBudget, and a demo VestaWallet.
 *
 * Usage:
 *   npx hardhat run scripts/deploy.ts --network baseSepolia
 *   npx hardhat run scripts/deploy.ts --network base
 *   npx hardhat run scripts/deploy.ts --network localhost
 */

import { ethers, network, run } from "hardhat";
import fs from "fs";
import path from "path";

async function main() {
  const [deployer] = await ethers.getSigners();
  console.log(`\n🚀 Deploying Vesta Protocol`);
  console.log(`   Network  : ${network.name}`);
  console.log(`   Deployer : ${deployer.address}`);

  const balance = await ethers.provider.getBalance(deployer.address);
  console.log(`   Balance  : ${ethers.formatEther(balance)} ETH\n`);

  // ─── 1. VestaRegistry ───────────────────────────────────────────────────
  console.log("📄 Deploying VestaRegistry...");
  const VestaRegistry = await ethers.getContractFactory("VestaRegistry");
  const registry      = await VestaRegistry.deploy();
  await registry.waitForDeployment();
  const registryAddress = await registry.getAddress();
  console.log(`   ✅ VestaRegistry  : ${registryAddress}`);

  // ─── 2. VestaBudget ─────────────────────────────────────────────────────
  console.log("📄 Deploying VestaBudget...");
  const VestaBudget = await ethers.getContractFactory("VestaBudget");
  const budget      = await VestaBudget.deploy();
  await budget.waitForDeployment();
  const budgetAddress = await budget.getAddress();
  console.log(`   ✅ VestaBudget    : ${budgetAddress}`);

  // ─── 3. Demo VestaWallet (deployer as both principal & agent) ───────────
  console.log("📄 Deploying demo VestaWallet...");
  const VestaWallet = await ethers.getContractFactory("VestaWallet");
  const wallet      = await VestaWallet.deploy(
    deployer.address, // agentAddress
    deployer.address  // principalAddress
  );
  await wallet.waitForDeployment();
  const walletAddress = await wallet.getAddress();
  console.log(`   ✅ VestaWallet    : ${walletAddress}`);

  // ─── 4. Register wallet in registry ─────────────────────────────────────
  console.log("\n🔗 Registering wallet in VestaRegistry...");
  const tx = await registry.register(deployer.address, walletAddress);
  await tx.wait();
  console.log("   ✅ Registered");

  // ─── 5. Save addresses ───────────────────────────────────────────────────
  const deployment = {
    network:          network.name,
    chainId:          network.config.chainId,
    deployedAt:       new Date().toISOString(),
    deployer:         deployer.address,
    VestaRegistry:    registryAddress,
    VestaBudget:      budgetAddress,
    VestaWallet_demo: walletAddress,
  };

  const outDir  = path.join(__dirname, "../deployments");
  const outFile = path.join(outDir, `${network.name}.json`);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(outFile, JSON.stringify(deployment, null, 2));
  console.log(`\n💾 Addresses saved → deployments/${network.name}.json`);

  // ─── 6. Print .env lines ─────────────────────────────────────────────────
  console.log("\n📋 Add to your .env.local:");
  console.log(`NEXT_PUBLIC_REGISTRY_ADDRESS=${registryAddress}`);
  console.log(`NEXT_PUBLIC_BUDGET_ADDRESS=${budgetAddress}`);

  // ─── 7. Verify on Basescan (skip localhost) ───────────────────────────────
  if (network.name !== "localhost" && network.name !== "hardhat") {
    console.log("\n🔍 Verifying contracts on Basescan...");
    await sleep(8000); // wait for indexer

    try {
      await run("verify:verify", { address: registryAddress, constructorArguments: [] });
      await run("verify:verify", { address: budgetAddress,   constructorArguments: [] });
      await run("verify:verify", {
        address: walletAddress,
        constructorArguments: [deployer.address, deployer.address],
      });
      console.log("   ✅ All contracts verified");
    } catch (e) {
      console.warn("   ⚠️  Verification failed (may already be verified):", (e as Error).message);
    }
  }

  console.log("\n🎉 Deployment complete!\n");
}

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
