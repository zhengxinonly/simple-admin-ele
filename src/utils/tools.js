export const rmValue = dict => {
    Object.keys(dict).forEach(key => {
        delete dict[key];
    });
};

export const hasRights = rights => {
    const userStore = userStore();
    return userStore.hasRights(rights);
};
