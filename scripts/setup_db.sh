#!/bin/bash
# Database setup script

# Install PostgreSQL if not already installed
# On Windows, you might need to install PostgreSQL separately

# Create database
createdb callingmaster

# Create user
createuser callingmaster --createdb --login --pwprompt

# Or use psql commands:
# psql -U postgres -c "CREATE DATABASE callingmaster;"
# psql -U postgres -c "CREATE USER callingmaster WITH PASSWORD 'password';"
# psql -U postgres -c "GRANT ALL PRIVILEGES ON DATABASE callingmaster TO callingmaster;"