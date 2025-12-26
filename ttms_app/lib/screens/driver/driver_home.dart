import 'package:flutter/material.dart';
import '../../services/api_service.dart';
import '../../models/incident.dart';
import '../../widgets/incident_card.dart';

class DriverHome extends StatefulWidget {
  const DriverHome({Key? key}) : super(key: key);

  @override
  State<DriverHome> createState() => _DriverHomeState();
}

class _DriverHomeState extends State<DriverHome> {
  List<Incident> incidents = [];

  @override
  void initState() {
    super.initState();
    fetchDriverIncidents();
  }

  void fetchDriverIncidents() async {
    final data = await ApiService.getAllIncidents(); // temporary
    setState(() {
      incidents = data;
    });
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Driver Dashboard'),
        actions: [
          IconButton(
            icon: const Icon(Icons.logout),
            onPressed: () {
              Navigator.pop(context);
            },
          ),
        ],
      ),
      body: ListView.builder(
        itemCount: incidents.length,
        itemBuilder: (context, index) {
          return IncidentCard(
            incident: incidents[index],
            showCancel: false, // driver cannot cancel
          );
        },
      ),
    );
  }
}
