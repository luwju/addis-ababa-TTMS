import 'package:flutter/material.dart';
import '../../services/api_service.dart';
import '../../models/incident.dart';
import '../../widgets/incident_card.dart';

class TrafficHome extends StatefulWidget {
  const TrafficHome({Key? key}) : super(key: key);

  @override
  State<TrafficHome> createState() => _TrafficHomeState();
}

class _TrafficHomeState extends State<TrafficHome> {
  List<Incident> incidents = [];

  @override
  void initState() {
    super.initState();
    fetchAllIncidents();
  }

  void fetchAllIncidents() async {
    final data = await ApiService.getAllIncidents();
    setState(() {
      incidents = data;
    });
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text("Traffic Dashboard")),
      body: ListView.builder(
        itemCount: incidents.length,
        itemBuilder: (context, index) {
          return IncidentCard(
            incident: incidents[index],
            showCancel: true, // traffic CAN cancel
          );
        },
      ),
    );
  }
}
