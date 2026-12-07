import { chaynsCall } from '../chaynsCall';

export function sendMessageToUser(userId, object) {
    if (!object.text) {
        return Promise.reject('no text specified');
    }
    return chaynsCall({
        'call': {
            'action': 325,
            'value': {
                'type': 'user',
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
                'type': 'page',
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
                'type': 'group',
                'groupId': groupId,
                'message': object
            }
        }
    });
}
