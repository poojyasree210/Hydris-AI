def generate_tasks(data):

    tasks = []

    if data["groundwater"] < 40:
        tasks.append(
            "Initiate groundwater recharge programs"
        )

    if data["leakage"] > 20:
        tasks.append(
            "Reduce water leakage in distribution systems"
        )

    if data["storage"] < 40:
        tasks.append(
            "Increase water storage capacity"
        )

    if data["pollution"] > 60:
        tasks.append(
            "Monitor and control pollution sources"
        )

    if data["demand"] > 80:
        tasks.append(
            "Optimize water demand management"
        )

    return tasks