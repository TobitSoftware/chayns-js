import { chaynsCall } from '../chaynsCall';

export function sendMessageToUser(userId, object) {
    if (!object.text) {
        return Promise.reject('no text specified');
    }
    return chaynsCall({
        'call': {
            'action': 325,
            'value': {
                'receiverPersonId': userId,
                'message': object
            }
        }
    });
}

export function sendMessageToPage(object) {
    if (!object.text) {
        return Promise.reject('no text specified');
    }

    return chaynsCall({
        'call': {
            'action': 325,
            'value': {
                'message': object
            }
        }
    });
}

export function sendMessageToGroup(groupId, object) {
    if (!object.text) {
        return Promise.reject('no text specified');
    }
    return chaynsCall({
        'call': {
            'action': 325,
            'value': {
                'groupId': groupId,
                'message': object
            }
        }
    });
}
