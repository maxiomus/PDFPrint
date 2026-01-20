/**
 * This class is the main view for the application. It is specified in `app.js` as the
 * "mainView" property. That setting automatically applies the "viewport"
 * plugin to promote that instance of this class to the body element.
 *
 * TODO - Replace this content of this view to suite the needs of your application.
 */
Ext.define('CM.view.main.Main', {
    extend: 'Ext.container.Viewport',

    requires: [
        'CM.view.main.MainController',
        'CM.view.main.MainModel',
        'Ext.layout.container.Border'        
    ],

    xtype: 'app-main',

    controller: 'main',        

    viewModel: {
        type: 'main'
    },
    
    layout: {
        type: 'border'
        //type: 'fit'
    },
    
    //title: 'Credit Memo List',
    //plugins: 'viewport',    

    //renderTo: Ext.getBody(),

    items: [
    /*
    {
        xtype: 'panel',
        bind: {
            title: '{title}'
        },
        region: 'west',
        //html: '<ul><li>This area is commonly used for navigation, for example, using a "tree" component.</li></ul>',
        width: 250,
        split: true,
        collapsible: true,
        collapsed: true,
        tbar: [{
            text: 'Logout',
            handler: 'onClickButton'
        }]
    },
    */
    {
        //region: 'center',
        xtype: 'tabpanel',
        title: 'Credit Memo List',
        iconCls: 'x-fa fa-money-check-alt',
        region: 'center',
        //layout: 'fit',
        titlePosition: 0,        
        tabPosition: 'left',
        //tabBarHeaderPosition: 0,
        header: {
            items: [{
                xtype: 'button',
                text: 'Logout',
                listeners: {
                    click: {
                        fn: 'onClickButton',
                        scope: this.controller
                    }
                }
            }]
        },

        items:[{            
            xtype: 'mainlist',
            tabConfig: {
                title: "Marketplace",
                iconCls: 'x-fa fa-sign'
                //width: 140
            }
        },{            
            xtype: 'n41-list',
            tabConfig: {
                title: "Retails",
                iconCls: 'x-fa fa-sign'
                //width: 140
            }
        }],

        listeners: {
            afterrender: {
                fn: 'onAfterRender'
            },
            tabchange: {
                fn: 'onTabChange'
            }
        }
    }],

    listeners: {
        
    }
    
});