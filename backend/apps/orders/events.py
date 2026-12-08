from asgiref.sync import async_to_sync
from channels.layers import get_channel_layer
from django.db import transaction


def broadcast_order_event(event_type: str, payload: dict, *, actor=None):
    message = {
        "type": "order.event",
        "payload": {
            "type": event_type,
            "order": payload,
            "actor": {
                "id": actor.id,
                "role": getattr(actor, "role", None),
                "name": actor.get_full_name() or actor.username,
            }
            if actor
            else None,
        },
    }

    def send_event():
        channel_layer = get_channel_layer()
        async_to_sync(channel_layer.group_send)("orders", message)

    transaction.on_commit(send_event, robust=True)
