import 'dart:convert';
import 'package:http/http.dart' as http;
import '../models/incident.dart';

class ApiService {
  static const String baseUrl = "http://127.0.0.1:8000/api";

  static Future<List<Incident>> getAllIncidents() async {
    final response = await http.get(Uri.parse("$baseUrl/incidents/"));

    if (response.statusCode == 200) {
      List data = json.decode(response.body);
      return data.map((e) => Incident.fromJson(e)).toList();
    } else {
      throw Exception("Failed to load incidents");
    }
  }
}
