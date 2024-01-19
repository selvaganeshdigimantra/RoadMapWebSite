import endpoint from "../../../Constant/endpoint";
import services from '../../../API-Client/index'


export const addRoadmap = (data, callback) => async (dispatch, getState) => {
    // const internet = getState().AuthReducer.internet;
    // if (!internet) {
    //     dispatch(showErrorSnackbar('noInternet'));
    // }
    // else {
    //     dispatch({ type: LOADER, payload: true });
        services.postRequest(
            endpoint.viewRoadmap.publish,
            data,
            (res) => {
                // dispatch({ type: LOADER, payload: false });
                // if (res.status === services.status_code.success) {
                    callback(res.data);
                // }
                // else
                    // callback([]);
            },
            (error) => {
                // dispatch({ type: LOADER, payload: false });
                // dispatch(showErrorSnackbar('wentWrong'));
                console.log(error)
            },
        );
    // };
}


export const registerRoadmap = (data, callback) => async (dispatch, getState) => {
    // const internet = getState().AuthReducer.internet;
    // if (!internet) {
    //     dispatch(showErrorSnackbar('noInternet'));
    // }
    // else {
    //     dispatch({ type: LOADER, payload: true });
        services.postRequest(
            endpoint.viewRoadmap.register,
            data,
            (res) => {
                // dispatch({ type: LOADER, payload: false });
                // if (res.status === services.status_code.success) {
                    callback(res.data);
                // }
                // else
                    // callback([]);
            },
            (error) => {
                // dispatch({ type: LOADER, payload: false });
                // dispatch(showErrorSnackbar('wentWrong'));
                console.log(error)
            },
        );
    // };
}