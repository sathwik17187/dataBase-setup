# MongoDB Setup Guide

## Option 1: Local MongoDB Installation

### Windows
1. Download MongoDB Community Server from [mongodb.com](https://www.mongodb.com/try/download/community)
2. Install MongoDB with default settings
3. Start MongoDB service:
   ```bash
   # MongoDB should start automatically as a Windows service
   # Or manually start it from Services
   ```

### macOS
```bash
# Using Homebrew
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb/brew/mongodb-community
```

### Linux (Ubuntu)
```bash
# Import MongoDB public GPG key
wget -qO - https://www.mongodb.org/static/pgp/server-7.0.asc | sudo apt-key add -

# Create list file for MongoDB
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu jammy/mongodb-org/7.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-7.0.list

# Reload package database
sudo apt-get update

# Install MongoDB
sudo apt-get install -y mongodb-org

# Start MongoDB
sudo systemctl start mongod
sudo systemctl enable mongod
```

## Option 2: MongoDB Atlas (Cloud)

1. Go to [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create a free account
3. Create a new cluster (free tier available)
4. Set up database access (create username/password)
5. Set up network access (allow your IP or 0.0.0.0/0 for all)
6. Get your connection string

## Environment Configuration

Create a `.env` file in your project root:

```bash
# For local MongoDB
MONGODB_URI=mongodb://localhost:27017/api-data-fetcher

# For MongoDB Atlas
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/api-data-fetcher?retryWrites=true&w=majority

# Server port
PORT=3000
```

## Verify Connection

After setting up MongoDB and starting your server, you should see:
```
Connected to MongoDB successfully.
```

## MongoDB Compass (Optional GUI)

Download [MongoDB Compass](https://www.mongodb.com/products/compass) for a visual interface to manage your database.

## Troubleshooting

### Connection Issues
- Ensure MongoDB is running
- Check your connection string
- Verify network access (for Atlas)
- Check firewall settings

### Permission Issues
- Ensure you have proper database access
- Check username/password for Atlas
- Verify database user roles 