import endpoint from '../../../Constant/endpoint';
import services from '../../../API-Client/index';


export const getSubtopicList = (endpointArg, callback) => async (dispatch, getState) => {
    // const internet = getState().AuthReducer.internet;
    // if (!internet) {
    //     dispatch(showErrorSnackbar('noInternet'));
    // }
    // else {
    //     dispatch({ type: LOADER, payload: true });
        services.getRequest(
            endpoint.topicScreen.subtopics,
            endpointArg
            ,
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
                console.log(error);
            },
        );
    // };
};
