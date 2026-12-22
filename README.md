# POIDH Android Audit: Agentic Onboarding Report

This repository contains the complete autonomous audit report, telemetry logs, and implementation proof for **poidh bounty #351** ("Put poidh's agentic onboarding to the test").

- **Live Deployed Website**: [https://poidh-android-audit.vercel.app](https://poidh-android-audit.vercel.app)
- **poidh Bounty #351**: [https://poidh.xyz/arbitrum/bounty/351](https://poidh.xyz/arbitrum/bounty/351)
- **Runtime Environment**: Termux Android ARM64
- **LLM Model**: `gemini-3.5-flash-lite`
- **Network**: Arbitrum One (Chain ID: 42161)
- **Agent Wallet**: `0x17874CceA89d6c94372F13ABB7311DBd8bF93E1c`

## Executive Summary
This project demonstrates end-to-end autonomous agentic capabilities:
1. **Discovery**: Probing `poidh.xyz` and integrating with the official MCP server endpoint (`/api/mcp`) to fetch bounty details.
2. **Execution**: Setting up Node.js with `viem` on Termux, verifying Arbitrum RPC connectivity, and executing pre-flight simulations.
3. **Deployment**: Building a mobile-friendly React/Vite/Tailwind audit site, generating Open Graph assets, pushing via `gh`, and deploying to Vercel.
4. **On-Chain Claim**: Submitting claim proofs directly to poidh on Arbitrum One.
