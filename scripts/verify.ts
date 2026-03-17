/**
 * Vesta Protocol — Verify Already Deployed Contracts
 *
 * Usage:
 *   npx hardhat run scripts/verify.ts --network baseSepolia
 */

import { run, network } from "hardhat";
import fs from "fs";
import path from "path";

async function main() {
  const deployFile = path.join(__dirname, `../deployments/${network.name}.json`);

  if (!fs.existsSync(deployFile)) {
    throw new Error(`No deployment found for ${network.name}. Run deploy.ts first.`);
  }

  const deployment = JSON.parse(fs.readFileSync(deployFile, "utf-8"));
  console.log(`\n🔍 Verifying contracts on ${network.name}...`);

  await run("verify:verify", {
    address: deployment.VestaRegistry,
    constructorArguments: [],
  });

  await run("verify:verify", {
    address: deployment.VestaBudget,
    constructorArguments: [],
  });

  await run("verify:verify", {
    address: deployment.VestaWallet_demo,
    constructorArguments: [deployment.deployer, deployment.deployer],
  });

  console.log("✅ All contracts verified\n");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
