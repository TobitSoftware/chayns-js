import { getCallbackName } from '../callback';
import { chaynsCall } from '../chaynsCall';
import { getUser } from './getUser';

let id = 0;

export async function sendMessageToUser(userId, object) {
    const callbackName = 'sendMessageToUser' + (++id);
    if (!object.text) {
        return Promise.reject('no text specified');
    }
    if (typeof userId === 'number') {
        console.warn('[chayns-js] sendMessageToUser: receiverPersonId received a userId. This will be deprecated in the future. Use personId instead.');
        const user = await getUser({ userId });
        if (!user) {
            return Promise.reject(new Error('send message requires a valid receiver person id'));
        }
        userId = user.PersonID;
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
