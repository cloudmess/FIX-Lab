"""FIX Protocol message parser, builder, and validator."""

# FIX tag dictionary — most commonly used tags
FIX_TAGS = {
    8: {"name": "BeginString", "type": "String", "required": True},
    9: {"name": "BodyLength", "type": "Length", "required": True},
    10: {"name": "CheckSum", "type": "String", "required": True},
    11: {"name": "ClOrdID", "type": "String"},
    14: {"name": "CumQty", "type": "Qty"},
    15: {"name": "Currency", "type": "Currency"},
    17: {"name": "ExecID", "type": "String"},
    21: {"name": "HandlInst", "type": "char", "values": {"1": "Automated-Private", "2": "Automated-Public", "3": "Manual"}},
    31: {"name": "LastPx", "type": "Price"},
    32: {"name": "LastQty", "type": "Qty"},
    34: {"name": "MsgSeqNum", "type": "SeqNum", "required": True},
    35: {"name": "MsgType", "type": "String", "required": True, "values": {
        "0": "Heartbeat", "1": "TestRequest", "2": "ResendRequest", "3": "Reject",
        "4": "SequenceReset", "5": "Logout", "8": "ExecutionReport", "9": "OrderCancelReject",
        "A": "Logon", "D": "NewOrderSingle", "F": "OrderCancelRequest",
        "G": "OrderCancelReplaceRequest", "H": "OrderStatusRequest",
        "V": "MarketDataRequest", "W": "MarketDataSnapshotFullRefresh",
        "X": "MarketDataIncrementalRefresh", "Y": "MarketDataRequestReject",
        "AD": "TradeCaptureReportRequest", "AE": "TradeCaptureReport",
    }},
    36: {"name": "NewSeqNo", "type": "SeqNum"},
    37: {"name": "OrderID", "type": "String"},
    38: {"name": "OrderQty", "type": "Qty"},
    39: {"name": "OrdStatus", "type": "char", "values": {
        "0": "New", "1": "PartiallyFilled", "2": "Filled", "4": "Canceled",
        "5": "Replaced", "6": "PendingCancel", "8": "Rejected", "A": "PendingNew", "E": "PendingReplace",
    }},
    40: {"name": "OrdType", "type": "char", "values": {"1": "Market", "2": "Limit", "3": "Stop", "4": "StopLimit"}},
    41: {"name": "OrigClOrdID", "type": "String"},
    43: {"name": "PossDupFlag", "type": "Boolean", "values": {"Y": "Yes", "N": "No"}},
    44: {"name": "Price", "type": "Price"},
    49: {"name": "SenderCompID", "type": "String", "required": True},
    52: {"name": "SendingTime", "type": "UTCTimestamp", "required": True},
    54: {"name": "Side", "type": "char", "values": {"1": "Buy", "2": "Sell", "5": "SellShort"}},
    55: {"name": "Symbol", "type": "String"},
    56: {"name": "TargetCompID", "type": "String", "required": True},
    58: {"name": "Text", "type": "String"},
    59: {"name": "TimeInForce", "type": "char", "values": {"0": "Day", "1": "GTC", "3": "IOC", "4": "FOK", "6": "GTD"}},
    60: {"name": "TransactTime", "type": "UTCTimestamp"},
    63: {"name": "SettlType", "type": "char", "values": {"0": "Regular", "1": "Cash", "2": "NextDay", "6": "Future"}},
    64: {"name": "SettlDate", "type": "LocalMktDate"},
    97: {"name": "PossResend", "type": "Boolean"},
    98: {"name": "EncryptMethod", "type": "int", "values": {"0": "None"}},
    100: {"name": "ExDestination", "type": "Exchange"},
    108: {"name": "HeartBtInt", "type": "int"},
    112: {"name": "TestReqID", "type": "String"},
    120: {"name": "SettlCurrency", "type": "Currency"},
    123: {"name": "GapFillFlag", "type": "Boolean"},
    141: {"name": "ResetSeqNumFlag", "type": "Boolean"},
    150: {"name": "ExecType", "type": "char", "values": {
        "0": "New", "1": "PartialFill", "2": "Fill", "4": "Canceled",
        "5": "Replaced", "8": "Rejected", "F": "Trade",
    }},
    151: {"name": "LeavesQty", "type": "Qty"},
    167: {"name": "SecurityType", "type": "String", "values": {
        "CS": "CommonStock", "FX": "FX", "FXSPOT": "FXSpot", "FXFWD": "FXForward",
        "FXSWAP": "FXSwap", "FXNDF": "FXNDF", "TBOND": "TreasuryBond",
        "CORP": "CorporateBond", "IRS": "InterestRateSwap",
    }},
    262: {"name": "MDReqID", "type": "String"},
    263: {"name": "SubscriptionRequestType", "type": "char", "values": {"0": "Snapshot", "1": "SnapshotPlusUpdates", "2": "Unsubscribe"}},
    264: {"name": "MarketDepth", "type": "int"},
    268: {"name": "NoMDEntries", "type": "NumInGroup"},
    269: {"name": "MDEntryType", "type": "char", "values": {"0": "Bid", "1": "Offer", "2": "Trade", "4": "OpeningPrice", "5": "ClosingPrice"}},
    270: {"name": "MDEntryPx", "type": "Price"},
    271: {"name": "MDEntrySize", "type": "Qty"},
    279: {"name": "MDUpdateAction", "type": "char", "values": {"0": "New", "1": "Change", "2": "Delete"}},
    553: {"name": "Username", "type": "String"},
    554: {"name": "Password", "type": "String"},
    # Add more as needed
}

# SOH character
SOH = "\x01"


def parse_fix_message(raw: str) -> dict:
    """Parse a raw FIX message string into structured fields.

    Accepts messages with SOH (\\x01), pipe (|), or caret (^) as delimiters.
    """
    if not raw or not raw.strip():
        return {"status": "error", "message": "Empty message"}

    raw = raw.strip()

    # Detect delimiter
    if SOH in raw:
        delimiter = SOH
    elif "|" in raw:
        delimiter = "|"
    elif "^" in raw:
        delimiter = "^"
    elif chr(1) in raw:
        delimiter = chr(1)
    else:
        delimiter = SOH  # default

    parts = raw.split(delimiter)
    fields = []
    msg_type = None
    msg_type_name = None

    for part in parts:
        part = part.strip()
        if not part or "=" not in part:
            continue
        tag_str, value = part.split("=", 1)
        try:
            tag_num = int(tag_str)
        except ValueError:
            fields.append({"tag": tag_str, "value": value, "name": "Unknown", "description": ""})
            continue

        tag_info = FIX_TAGS.get(tag_num, {})
        tag_name = tag_info.get("name", f"Tag{tag_num}")

        # Resolve value meaning
        value_meaning = ""
        if "values" in tag_info and value in tag_info["values"]:
            value_meaning = tag_info["values"][value]

        if tag_num == 35:
            msg_type = value
            msg_type_name = value_meaning or value

        fields.append({
            "tag": tag_num,
            "name": tag_name,
            "value": value,
            "meaning": value_meaning,
            "required": tag_info.get("required", False),
            "type": tag_info.get("type", "String"),
        })

    if not fields:
        return {"status": "error", "message": "No valid FIX fields found"}

    return {
        "status": "ok",
        "msg_type": msg_type,
        "msg_type_name": msg_type_name,
        "field_count": len(fields),
        "fields": fields,
    }


def calculate_checksum(msg: str) -> str:
    """Calculate FIX checksum (sum of all bytes mod 256, zero-padded to 3 digits)."""
    total = sum(ord(c) for c in msg)
    return f"{total % 256:03d}"


def calculate_body_length(body: str) -> int:
    """Calculate body length (everything between tag 9 and tag 10)."""
    return len(body)


def build_fix_message(msg_type: str, fields: dict) -> dict:
    """Build a FIX message from a message type and field dict.

    fields: {tag_number_or_name: value, ...}
    """
    begin_string = fields.pop("8", fields.pop("BeginString", "FIX.4.4"))
    sender = fields.pop("49", fields.pop("SenderCompID", "SENDER"))
    target = fields.pop("56", fields.pop("TargetCompID", "TARGET"))
    seq_num = fields.pop("34", fields.pop("MsgSeqNum", "1"))
    sending_time = fields.pop("52", fields.pop("SendingTime", "20240101-12:00:00.000"))

    # Build body (everything between tag 9= and tag 10=)
    body_parts = [
        f"35={msg_type}",
        f"49={sender}",
        f"56={target}",
        f"34={seq_num}",
        f"52={sending_time}",
    ]

    # Add remaining fields
    for key, value in fields.items():
        # Resolve tag name to number if needed
        if isinstance(key, str) and not key.isdigit():
            tag_num = next((t for t, info in FIX_TAGS.items() if info["name"] == key), key)
        else:
            tag_num = key
        body_parts.append(f"{tag_num}={value}")

    body = SOH.join(body_parts) + SOH
    body_length = len(body)

    # Header
    header = f"8={begin_string}{SOH}9={body_length}{SOH}"

    # Calculate checksum
    checksum = calculate_checksum(header + body)

    full_message = f"{header}{body}10={checksum}{SOH}"

    # Also provide a display version with | delimiter
    display_message = full_message.replace(SOH, "|")

    return {
        "status": "ok",
        "message": full_message,
        "display": display_message,
        "body_length": body_length,
        "checksum": checksum,
        "msg_type": msg_type,
        "msg_type_name": FIX_TAGS[35]["values"].get(msg_type, msg_type),
    }


def validate_fix_message(raw: str) -> dict:
    """Validate a FIX message for structural correctness."""
    parsed = parse_fix_message(raw)
    if parsed.get("status") == "error":
        return parsed

    errors = []
    warnings = []
    fields = parsed["fields"]

    # Check required header fields
    tag_nums = [f["tag"] for f in fields if isinstance(f["tag"], int)]

    if 8 not in tag_nums:
        errors.append("Missing BeginString (tag 8)")
    elif fields[0]["tag"] != 8:
        errors.append("BeginString (tag 8) must be the first field")

    if 9 not in tag_nums:
        errors.append("Missing BodyLength (tag 9)")
    elif len(fields) > 1 and fields[1]["tag"] != 9:
        errors.append("BodyLength (tag 9) must be the second field")

    if 35 not in tag_nums:
        errors.append("Missing MsgType (tag 35)")
    elif len(fields) > 2 and fields[2]["tag"] != 35:
        errors.append("MsgType (tag 35) must be the third field")

    if 10 not in tag_nums:
        errors.append("Missing CheckSum (tag 10)")
    elif fields[-1]["tag"] != 10:
        errors.append("CheckSum (tag 10) must be the last field")

    if 49 not in tag_nums:
        errors.append("Missing SenderCompID (tag 49)")
    if 56 not in tag_nums:
        errors.append("Missing TargetCompID (tag 56)")
    if 34 not in tag_nums:
        warnings.append("Missing MsgSeqNum (tag 34)")
    if 52 not in tag_nums:
        warnings.append("Missing SendingTime (tag 52)")

    # Check checksum if present
    checksum_field = next((f for f in fields if f["tag"] == 10), None)
    if checksum_field:
        # Rebuild message up to checksum to verify
        # This is approximate since we may have normalized delimiters
        pass  # TODO: exact checksum validation requires original bytes

    # Check for unknown tags
    for f in fields:
        if isinstance(f["tag"], int) and f["tag"] not in FIX_TAGS:
            warnings.append(f"Unknown tag {f['tag']} (may be custom)")

    return {
        "status": "ok",
        "valid": len(errors) == 0,
        "errors": errors,
        "warnings": warnings,
        "field_count": len(fields),
        "msg_type": parsed.get("msg_type"),
        "msg_type_name": parsed.get("msg_type_name"),
    }


def get_fix_dictionary() -> dict:
    """Return the FIX tag dictionary for the frontend."""
    return {
        "tags": {
            str(tag): {
                "name": info["name"],
                "type": info.get("type", "String"),
                "required": info.get("required", False),
                "values": info.get("values"),
            }
            for tag, info in FIX_TAGS.items()
        }
    }
