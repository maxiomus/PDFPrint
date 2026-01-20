Ext.define('CM.view.login.Login', {
    extend: 'Ext.form.Panel',

    xtype: 'login',

    requires: [
        'CM.view.login.LoginController',
        'CM.view.login.LoginModel'
    ],

    controller: 'login',
    viewModel: {
        type: 'login'
    },

    title: 'Login',
    
    bodyPadding: 20,
    width: 320,
    float: true,
    modal: true,
    centered: true,
    autoSize: true,

    items: [{
        xtype: 'textfield',
        allowBlank: false,
        required: true,
        label: 'User ID',
        name: 'username',
        placeholder: 'user id'
    }, {
        xtype: 'passwordfield',
        allowBlank: false,
        required: true,
        label: 'Password',
        name: 'password',
        placeholder: 'password'
    }, {
        xtype: 'checkbox',
        boxLabel: 'Remember me',
        name: 'remember'
    }],

    buttons: [{
        text: 'Login',
        handler: 'onLogin'
    }]
});