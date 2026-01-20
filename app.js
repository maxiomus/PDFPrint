/*
 * This file launches the application by asking Ext JS to create
 * and launch() the Application class.
 */
Ext.application({
    extend: 'CM.Application',

    name: 'CM',

    requires: [
        // This will automatically load all classes in the CreditMemo namespace
        // so that application classes do not need to require each other.
        'CM.*'
    ]

    // The name of the initial view to create.
    //mainView: 'CM.view.main.Main'
});
