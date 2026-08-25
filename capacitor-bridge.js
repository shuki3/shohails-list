window.LocalNotifications = {
    requestPermissions: async function() {
        return await Capacitor.Plugins.LocalNotifications.requestPermissions();
    },

    schedule: async function(options) {
        return await Capacitor.Plugins.LocalNotifications.schedule(options);
    },

    cancel: async function(options) {
        return await Capacitor.Plugins.LocalNotifications.cancel(options);
    }
};