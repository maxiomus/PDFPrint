
Ext.define('CM.view.login.Login',{
    extend: 'Ext.window.Window',

    requires: [
        'CM.view.login.LoginController',
        'CM.view.login.LoginModel',
        'Ext.form.Panel'
    ],

    xtype: 'login',

    controller: 'login',
    viewModel: {
        type: 'login'
    },

    bodyPadding: 10,

    title: 'Login',
    closable: false,
    autoShow: true,

    items: {
        xtype: 'form',
        reference: 'form',
        items: [{
            xtype: 'textfield',
            name: 'username',
            fieldLabel: 'Username',
            allowBlank: false
        }, {
            xtype: 'textfield',
            name: 'password',
            inputType: 'password',
            fieldLabel: 'Password',
            allowBlank: false,
            minLength: 3,
            listeners: {
                specialkey: 'onTextFieldSpecialKey',
                keypress: 'onTextFieldKeyPressed'
            }
        }, {
            xtype: 'displayfield',
            hideEmptyLabel: false,
            hidden: true,
            value: 'Enter any non-blank password'
        }],
        buttons: [{
            text: 'Login',
            formBind: true,
            listeners: {
                click: 'onLoginClick'
            }
        }]
    }
});
