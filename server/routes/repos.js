import express from "express";
const router = express.Router();

import simpleGit from "simple-git";
import { fileURLToPath } from "url";
import path from "path";
import fs from "fs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const tempDir = path.join(__dirname, "temp");

router.post("/get-repo", async (req, res) => {
  const { repoUrl } = req.body;
  if (!repoUrl)
    return res.status(400).json({ message: "Please enter a valid URL!" });

  try {
    // Extract repo name from URL
    const repoNameMatch = repoUrl.match(/\/([^\/]+?)(?:\.git)?$/);
    if (!repoNameMatch) return res.status(400).json({ message: "Invalid repo URL!" });
    const repoName = repoNameMatch[1];

    const userRepoDir = path.join(tempDir, repoName);

    // Ensure temp folder exists
    if (!fs.existsSync(tempDir)) fs.mkdirSync(tempDir, { recursive: true });

    // If the repo already exists, remove it (optional)
    if (fs.existsSync(userRepoDir)) {
      fs.rmSync(userRepoDir, { recursive: true, force: true });
    }

    // Clone the repo shallowly
    const git = simpleGit();
    await git.clone(repoUrl, userRepoDir, ["--depth", "1", "--single-branch"]);

    // Read repo content (skip .git folder)
    const files = fs.readdirSync(userRepoDir).filter(f => f !== ".git");

    res.status(200).json({ repoName, files });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server downtime!" });
  }
});

export default router;
