import 'package:flutter/material.dart';

class DriverHome extends StatelessWidget {
  const DriverHome({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Driver Dashboard')),
      body: const Center(
        child: Text(
          'Welcome Driver 👋',
          style: TextStyle(fontSize: 20),
        ),
      ),
    );
  }
}
