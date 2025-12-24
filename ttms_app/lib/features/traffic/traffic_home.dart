import 'package:flutter/material.dart';

class TrafficHome extends StatelessWidget {
  const TrafficHome({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Traffic Officer Dashboard')),
      body: const Center(
        child: Text(
          'Welcome Traffic Officer 🚦',
          style: TextStyle(fontSize: 20),
        ),
      ),
    );
  }
}
