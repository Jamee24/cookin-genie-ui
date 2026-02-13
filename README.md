# <APP_NAME>

A NEMT Dispatch platform for transportation providers. NEMT stands for **Non-Emergency Medical Transport**

#### Table Of Contents

1. [Getting Started](#markdown-header-1-getting-started) 
    - [Prerequisites](#markdown-header-prerequisites)
    - [Setup Services](#markdown-header-setup-services)
    - [Set up the App](#markdown-header-set-up-the-app)  

1. [Running the tests](#markdown-header-2-running-the-tests) 
1. [Deployment](#markdown-header-3-deployment) 
1. [Contributing](#markdown-header-4-contributing) 
1. [Versioning](#markdown-header-5-versioning) 

## 1. Getting Started

These instructions will get you a copy of the project up and running on your local machine for development and testing purposes. See deployment for notes on how to deploy the project on a live system.

### Prerequisites

The application is built in Node JS. There are some toolset which one needs to have on their machine.

**NodeJS**

It is advisable to use [NVM (Node Version Manager)](https://github.com/nvm-sh/nvm#install--update-script) to install NodeJS.
The current version of NodeJS being used for development and deployment is 12.18.3.

Once the NVM is installed, please install following command to install NodeJS - 

```
nvm install v12.18.3
```

OR (For Latest Version)

```
nvm install --lts
```
### Setup Services

1. Open Terminal in directory './nemt.deployment/docker-compose/local-dev-instance-services'
2. Run: `docker-compose up -d`

It will setup RabbitMq, MariaDb, MongoDb and MongoExpress on your machine.

Service Configuration:
> Use the following configuration to setup .env files in micro services.

#### RabbitMq
- MQ Port: 5672
- Management UI: http://localhost:8084

#### MariaDb
- PORT: 3306
- User: root
- Password: pass123

#### MongoDb
- PORT: 6000
- User: admin
- Password: pass123

#### MongoExpress
- UI: http://localhost:8085
- Login: admin/pass@123


### Set up the App

To get the app setup and running - 

1. First Time - Run **seed.sh** from the terminal
2. Continuous Dev - Run **make.sh** after each merge from the master branch

## 2. Running the tests

COMING SOON

### Break down into end to end tests

Explain what these tests test and why

```
Give an example
```

### And coding style tests

Explain what these tests test and why

```
Give an example
```

## 3. Deployment

Add additional notes about how to deploy this on a live system


## 4. Contributing

Please read [CONTRIBUTING.md](https://bitbucket.org/taazaainc/dotnetcore-api/src/2ae31e824345/CONTRIBUTING.md) for details on our code of conduct, and the process for submitting pull requests to us.

## 5. Versioning

We use [SemVer](http://semver.org/) for versioning. For the versions available, see the [tags on this repository](https://github.com/your/project/tags). 
