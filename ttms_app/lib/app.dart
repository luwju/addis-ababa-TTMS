import 'package:flutter/material.dart';

class TTMSApp extends StatelessWidget {
  const TTMSApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'TTMS App',
      theme: ThemeData(
        primarySwatch: Colors.blue,
      ),
      home: const HomePage(),
    );
  }
}

class HomePage extends StatelessWidget {
  const HomePage({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Traffic Tracker'),
      ),
      body: const Center(
        child: Text('Welcome to TTMS App!'),
      ),
    );
  }
}
