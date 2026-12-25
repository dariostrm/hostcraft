# HostCraft – Software Requirements Specification (SRS)

*Members: Jovanovic Djordje, Chrigui Mohammed, Stromajer Dario, Berari Andrei, Daris Murselovic*

## Introduction

### Purpose

HostCraft is a web application for the simplified creation and management of Minecraft servers on your own hardware.

#### Background and Goals of the Project

Creating and managing Minecraft servers manually requires technical knowledge and often involves considerable configuration effort. The goal of HostCraft is to simplify this process.

HostCraft is a self-hosted, containerized web application for creating and managing Minecraft servers on your own hardware. Basic technical knowledge is still required, but HostCraft makes creating, configuring and managing Minecraft servers considerably easier.

The application is provided as a Docker image. Installation and setup can be done via an installation script. The backend handles the creation and management of the Docker containers, with each Minecraft server running in its own container.

Through a central web dashboard, the host can create and manage Minecraft servers without having to know the corresponding command-line commands.

Further functions, such as maintenance work and the management of players, mods, plugins and game worlds, are planned as possible extensions.

The HostCraft web interface is intended exclusively for access within the local network (LAN), while the created Minecraft servers can also be made reachable over the internet through a corresponding manual network configuration.

Actors:

- Host: installs HostCraft, creates and manages servers for themselves and friends, grants permissions.
- Fellow player: manages servers shared with them and, with permission, creates their own
- Docker: runs HostCraft and the Minecraft servers as containers
- Mod platform: Can provide mods for installation via an API. Alternatively, adding mods manually as .jar files is conceivable. The concrete implementation has not been decided yet.

#### Organizational Context

HostCraft is being developed as a group project in the Software Engineering course at FH Campus Wien.

#### Technical, Economic, Organizational and Ergonomic Goals

| **Area** | **Goal** |
|---|---|
| Technical | Simplified server management |
| Economic | Use of own hardware |
| Organizational | Central management of servers |
| Ergonomic | Easy operation via a web interface |

### Product Scope

#### Must-Criteria

| **Number** | **Requirement** |
|---|---|
| M01 | The web application must provide the host with the ability to log in. |
| M02 | The web application must provide the host with the ability to create a Minecraft server with an individual name. |
| M03 | The web application must show the host an overview of the created servers with their status and connection address in the local network. |
| M04 | The web application must provide the host with the ability to start a server. |
| M05 | The web application must provide the host with the ability to stop a server. |
| M06 | The web application must provide the host with the ability to delete a server. |

#### Should-Criteria

| **Number** | **Requirement** |
|---|---|
| S01 | The web application should provide the host with the ability to change the most important server settings. |
| S02 | The web application should provide the host with the ability to view the server logs. |
| S03 | The web application should provide the host with the ability to execute console commands. |
| S04 | The web application should provide the host with the ability to create backups. |
| S05 | The web application should provide the host with the ability to restore backups. |
| S06 | The web application should provide the host with the ability to install mods. |
| S07 | The web application should provide the host with the ability to restart a server. |
| S08 | The web application should provide the host with the ability to view the connected players of a server. |
| S09 | The web application should provide the host with the ability to remove individual players from the server. |

#### Could-Criteria

| **Number** | **Requirement** |
|---|---|
| C01 | The web application could provide the host with the ability to grant permissions. |
| C02 | The web application could provide the host with the ability to manage server files. |
| C03 | The web application could provide the host with the ability to set up automatic backups. |
| C04 | The web application could show the host the resource usage of a server. |
| C05 | The web application could provide the host with the ability to install modpacks. |
| C06 | The web application could provide the host with the ability to install plugins. |
| C07 | The web application could provide the host with the ability to make the HostCraft web interface securely accessible over the internet, outside the local network. |

#### Won't-Criteria

| **Number** | **Exclusion** |
|---|---|
| W01 | HostCraft will not be offered as a central or commercial hosting service. |
| W02 | The application supports only Minecraft Java Edition. Support for Bedrock Edition is not planned. |
| W03 | Managing Minecraft servers on multiple host machines is not part of the project. |
| W05 | The automatic configuration of routers, port forwarding and DNS services is not part of the project. |
| W06 | Running HostCraft on Windows and macOS is not officially supported. |

### Data Storage Requirements

| **Number** | **Requirement** |
|---|---|
| NF01 | The created Minecraft servers and their game worlds must be preserved after a restart of HostCraft. |

### User Interface Requirements

| **Number** | **Requirement** |
|---|---|
| NF02 | The web application must be usable in Google Chrome. |
| NF03 | Basic server management must be possible without manually entering command-line commands. |

### Performance Requirements

| **Number** | **Requirement** |
|---|---|
| NF04 | With local access and up to three created servers, the server overview must be displayed within five seconds. |

### Deployment and Operation Requirements

| **Number** | **Requirement** |
|---|---|
| NF05 | Passwords must not be stored in plain text. |
| NF06 | HostCraft must be provided as a Docker image. |
| NF07 | HostCraft must be able to run on a Linux machine with Docker. |
| NF08 | It should be possible to set up HostCraft using an installation script. |

### Quality Requirements

| **Number** | **Requirement** |
|---|---|
| NF09 | Each Minecraft server must run in its own Docker container. |
| NF10 | Stopping a Minecraft server must not interrupt other running Minecraft servers. |
