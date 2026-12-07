import { getCallbackName } from '../callback';
import { chaynsCall } from '../chaynsCall';

let id = 0;

export function sendMessageToUser(userId, object) {
    const callbackName = 'sendMessageToUser' + (++id);
    if (!object.text) {
        return Promise.reject('no text specified');
    }
    return chaynsCall({
        'call': {
            'action': 325,
            'value': {
                'callback': getCallbackName(callbackName),
                'type': 'user',
                'receiverPersonId': userId,
                'message': object
            }
        },
        callbackName
    }).then((result) => {
        if (window._chaynsCallbacks) {
            delete window._chaynsCallbacks[callbackName];
        }
        return result;
    });
}

export function sendMessageToPage(object) {
    const callbackName = 'sendMessageToPage' + (++id);
    if (!object.text) {
        return Promise.reject('no text specified');
    }

    return chaynsCall({
        'call': {
            'action': 325,
            'value': {
                'callback': getCallbackName(callbackName),
                'type': 'page',
                'message': object
            }
        },
        callbackName
    }).then((result) => {
        if (window._chaynsCallbacks) {
            delete window._chaynsCallbacks[callbackName];
        }
        return result;
    });
}

export function sendMessageToGroup(groupId, object) {
    const callbackName = 'sendMessageToGroup' + (++id);
    if (!object.text) {
        return Promise.reject('no text specified');
    }
    return chaynsCall({
        'call': {
            'action': 325,
            'value': {
                'callback': getCallbackName(callbackName),
                'type': 'group',
                'groupId': groupId,
                'message': object
            }
        },
        callbackName
    }).then((result) => {
        if (window._chaynsCallbacks) {
            delete window._chaynsCallbacks[callbackName];
        }
        return result;
    });
}
