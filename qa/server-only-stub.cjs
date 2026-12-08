// Stands in for the `server-only` package when a script imports a server module
// directly in Node. Next aliases that package away in server builds; outside Next
// it throws, which would stop every script before it reaches the browser.
module.exports = {};
