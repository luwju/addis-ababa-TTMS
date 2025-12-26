import 'package:flutter/material.dart';
import '../models/incident.dart';

class IncidentCard extends StatelessWidget {
  final Incident incident;
  final bool showCancel;

  const IncidentCard({
    super.key,
    required this.incident,
    this.showCancel = false,
  });

  @override
  Widget build(BuildContext context) {
    return Card(
      margin: const EdgeInsets.all(8),
      child: ListTile(
        title: Text(incident.type),
        subtitle: Text("Status: ${incident.status}"),
        trailing: showCancel
            ? IconButton(
                icon: const Icon(Icons.cancel, color: Colors.red),
                onPressed: () {
                  // cancel incident (later)
                },
              )
            : null,
      ),
    );
  }
}
