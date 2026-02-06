#!/usr/bin/env python3
"""
Simple HTTP server to run Raymond's Diabetes Dashboard frontend
No dependencies needed - uses Python's built-in http.server
"""
import http.server
import socketserver
import webbrowser
import os

PORT = 8080

class MyHTTPRequestHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        # Add CORS headers
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        super().end_headers()

def main():
    # Change to the directory containing the HTML files
    os.chdir(os.path.dirname(os.path.abspath(__file__)))
    
    Handler = MyHTTPRequestHandler
    
    with socketserver.TCPServer(("", PORT), Handler) as httpd:
        print("=" * 60)
        print("🏥 Raymond's Diabetes Management Dashboard")
        print("=" * 60)
        print(f"\n✅ Server running at: http://localhost:{PORT}")
        print(f"✅ Dashboard URL: http://localhost:{PORT}/index.html")
        print("\n📋 Features available:")
        print("   - Diabetes Risk Assessment")
        print("   - Management Recommendations")
        print("   - Educational Content")
        print("\n⚠️  Note: Backend API is not running")
        print("   The dashboard will display but API calls won't work")
        print("   To run the full app, install dependencies first")
        print("\n🛑 Press Ctrl+C to stop the server")
        print("=" * 60)
        
        # Open browser automatically
        webbrowser.open(f'http://localhost:{PORT}/index.html')
        
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\n\n👋 Server stopped. Goodbye!")

if __name__ == "__main__":
    main()
