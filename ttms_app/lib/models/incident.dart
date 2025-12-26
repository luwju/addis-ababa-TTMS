class Incident {
  final int id;
  final String type;
  final String status;

  Incident({required this.id, required this.type, required this.status});

  factory Incident.fromJson(Map<String, dynamic> json) {
    return Incident(
      id: json['id'],
      type: json['incident_type'],
      status: json['status'],
    );
  }
}
