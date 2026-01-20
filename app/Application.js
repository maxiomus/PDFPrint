/**
 * The main application class. An instance of this class is created by app.js when it
 * calls Ext.application(). This is the ideal place to handle application launch and
 * initialization details.
 */
Ext.define('CM.Application', {
    extend: 'Ext.app.Application',
    
    name: 'CM',

    stores: [
        'Styles', 'StyleColors', 'Colors', 'Customers'
    ],

    views: [
        'login.Login',
        'main.Main'
    ],

    quickTips: false,
    platformConfig: {
        desktop: {
            quickTips: true
        }
    },
    
    launch: function () {
        var loggedIn,
            view = 'login';
        
        loggedIn = localStorage.getItem('AppLoggedIn');
        console.log('launch', loggedIn);

        if(loggedIn) {
            CM.LoggedInUser = Ext.create('CM.model.security.User', {
                nvltUser: localStorage.getItem('nvltUser'),
                name: localStorage.getItem('name'),
                email: localStorage.getItem('email'),
                user_type: localStorage.getItem('user_type'),
                user_group: localStorage.getItem('user_group')
            });

            view = 'app-main';            
            
        }        

        Ext.widget(view);             
    },

    onAppUpdate: function () {
        Ext.Msg.confirm('Application Update', 'This application has an update, reload?',
            function (choice) {
                if (choice === 'yes') {
                    window.location.reload();
                }
            }
        );
    }
});
