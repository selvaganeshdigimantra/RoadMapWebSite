const AuthReducerInitialState = {
    loggedIn: false
};

export const authReducer = (state = AuthReducerInitialState, action) => {
    switch (action.type) {
        case 'SUCCESSFUL_LOGIN':
            return {
                ...state,
                loggedIn: action.payload
            };
        default:
            return state;   
    }
};
