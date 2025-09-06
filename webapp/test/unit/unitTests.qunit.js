/* global QUnit */
QUnit.config.autostart = false;

sap.ui.getCore().attachInit(function () {
	"use strict";

	sap.ui.require([
		"zgopifiorielements/test/unit/AllTests"
	], function () {
		QUnit.start();
	});
});
