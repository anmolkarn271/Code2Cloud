const axios = require("axios");

const githubApi = axios.create({
  baseURL: "https://api.github.com",
  headers: {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
  },
});

const getRepository = async (owner, repo) => {
  const response = await githubApi.get(
    `/repos/${owner}/${repo}`
  );

  return response.data;
};

const getBranches = async (owner, repo) => {
  const response = await githubApi.get(
    `/repos/${owner}/${repo}/branches`
  );

  return response.data;
};

module.exports = {
  getRepository,
  getBranches,
};

