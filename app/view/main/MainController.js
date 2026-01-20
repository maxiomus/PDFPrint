/**
 * This class is the controller for the main view for the application. It is specified as
 * the "controller" of the Main view class.
 */
Ext.define('CM.view.main.MainController', {
    extend: 'Ext.app.ViewController',

    alias: 'controller.main',

    init: function () {

    },

    onAfterRender: function (tabs) {
        var me = this,
            view = me.getView();                  
            
        
        var el = Ext.getBody();            
        
        el.on('keydown', function(evt, el){
            //console.log('scan', tabs.getActiveTab());
            var text = tabs.getActiveTab().down('textfield');
            if(evt.getKey() === evt.F4 || evt.getKey() === evt.ENTER){
                text.focus(false, 10);
            }
            
        });

        /*
        el.on('mousedown', function(evt, el){
            text.focus(false, 10);
                        
        });
        */
    },

    /**
     * 
     * @param {*} tab tabPanel Ext.tab.Panel 
     * @param {*} nc newCard Ext.Component
     * @param {*} oc oldCard Ext.Component
     */

    onTabChange: function(tab, nc, oc) {
        console.log('tab change', nc, nc.down('textfield'));
        nc.down('textfield').focus(false, 10);
    },

    onClickButton: function () {

        // Remove the localStorage key/value
        localStorage.removeItem('AppLoggedIn');

        // Remove Main View
        console.log('onClickButton', this.getView());
        this.getView().destroy();

        // Add the Login Window
        Ext.widget('login');

    },

    onItemSelected: function (sender, record) {
        Ext.Msg.confirm('Confirm', 'Are you sure?', 'onConfirm', this);
    },

    onConfirm: function (choice) {
        if (choice === 'yes') {
            //
        }
    }
});
