// @ts-check
import { defineConfig, devices } from '@playwright/test';

  /**   
    * @see https://playwright.dev/docs/test-configuration
  */
const Config=({
  testDir: './tests',
  //timeout=40000,
  expect:{
    timeout:40000,
  },
  reporter:'html',
  use:{
    browserName: "chromium",
    headless: false
  },
});
module.exports=Config

  