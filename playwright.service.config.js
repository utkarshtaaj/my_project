if (process.env.development === "true") {
  require("dotenv").config();
}

import {
  getServiceConfig,
  ServiceOS,
} from "@azure/microsoft-playwright-testing";
import { defineConfig } from "@playwright/test";
import config from "./playwright.config";

/* Learn more about service configuration at https://aka.ms/mpt/config */
export default defineConfig(
  config,
  getServiceConfig(config, {
    exposeNetwork: "<loopback>",
    timeout: 35000,
    os: ServiceOS.LINUX,
    useCloudHostedBrowsers: true,
    serviceAuthType: "ACCESS_TOKEN",
  }),
  {
    /* 
    Playwright Testing service reporter is added by default.
    This will override any reporter options specified in the base playwright config.
    If you are using more reporters, please update your configuration accordingly.
    */
    reporter: [
      ["html"],
      ["list"],
      ["json", { outputFile: "reports/result.json" }],
      //["@azure/microsoft-playwright-testing/reporter"],
    ],
  }
);
