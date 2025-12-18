// This file is required by karma.conf.js and loads recursively all the .spec and framework files

import 'zone.js/testing';
import { getTestBed } from '@angular/core/testing';
import {
  BrowserDynamicTestingModule,
  platformBrowserDynamicTesting
} from '@angular/platform-browser-dynamic/testing';

// First, initialize the Angular testing environment.
getTestBed().initTestEnvironment(
  BrowserDynamicTestingModule,
  platformBrowserDynamicTesting(),
  { teardown: { destroyAfterEach: true } } // Added teardown option for consistency
);

// Import test files directly
import './app/services/cart.service.spec';
import './app/features/user-dashboard/user-dashboard.component.spec';
import './app/services/auth.service.spec';
import './app/shared/components/product-card/product-card.component.spec';
// Add any other spec files you have created or modified here
