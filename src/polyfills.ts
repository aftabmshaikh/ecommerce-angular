/**
 * This file includes polyfills needed by Angular and is loaded before the app.
 * You can add your own extra polyfills to this file.
 */

import 'zone.js';  // Included with Angular CLI.

/***************************************************************************************************
 * APPLICATION IMPORTS
 */

// Add global to window, assigning the value of window itself.
(window as any).global = window;

// Add browser globals to the global object
(window as any).process = {
  env: { DEBUG: undefined },
};

// Add buffer
import { Buffer } from 'buffer';
(window as any).Buffer = Buffer;
