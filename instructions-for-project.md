I need you to help me generate an llm ai assistent prompt that will allow the agent to perform a deep analysis of the following 3 local repositories, which focus on different methods for crafting LLM instruction frameworks to deliver exceptional ai developer agent performance.
D:\Documents\GitHub\BMAD-METHOD
D:\Documents\GitHub\spec-kit
D:\Documents\GitHub\context-engineering-intro
I want to condense these large frameworks, find commonalities that can be leveraged in creating my own, compact, and quick to deploy framework with support for windsurf, cursor, vscode, vscode-insider, kiro, trae, claude code, gemini cli and openai codex cli, where the installation for each will leverage the tools available to each application for customizing slash commands, custom development agents, a framework for project scope, prd & prp document generation and task management.
All of the new framework documents should be properly organized in folder:
D:\Documents\GitHub\AgentDevFramework
And for each tool, the framework should allow for the configuration of these mcp tools to be installed in each, with the necessary modifications to allow them to work with that tool specifically (with the correct api keys provided and likely saved to a .env file or something like it to avoid exposing them in github repo):
{
  "mcpServers": {
    "context7": {
      "url": "https://mcp.context7.com/mcp",
      "headers": {
        "CONTEXT7_API_KEY": "ctx7sk-31649d39-9a68-4db4-9b9e-a410e19c85a1"
      }
    },
    "brave-search": {
      "command": "npx",
      "args": [
        "-y",
        "@modelcontextprotocol/server-brave-search"
      ],
      "env": {
        "BRAVE_API_KEY": "BSATsK2fd_FfjQBEIhyhELOM8ORjCRC"
      }
    },
    "mem0-mcp-server": {
      "command": "npx",
      "args": [
        "-y",
        "@smithery/cli@latest",
        "run",
        "@pinkpixel-dev/mem0-mcp-server",
        "--key",
        "db90471d-0a54-4ed6-9f65-a6783f0135ef",
        "--profile",
        "interesting-skink-DvdDad"
      ]
    },
    "clear-thought": {
      "command": "npx",
      "args": [
        "-y",
        "@smithery/cli@latest",
        "run",
        "@waldzellai/clear-thought",
        "--key",
        "db90471d-0a54-4ed6-9f65-a6783f0135ef"
      ]
    },
    "archon": {
      "url": "http://archon.ad.iservu.cc:8051/mcp"
    },
    "openmemory": {
      "command": "npx",
      "args": [
        "-y",
        "openmemory"
      ],
      "env": {
        "OPENMEMORY_API_KEY": "om-04dwc3uu72k238mzi4dry0m61tlq1uid",
        "CLIENT_NAME": "cursor"
      }
    },
    "deepwiki": {
      "type": "http",
      "url": "https://mcp.deepwiki.com/sse",
      "gallery": true,
      "version": "0.0.1"
    }
  }
}

Can we integrate an interactive approach to providing relevant project documentation websites or files to be parsed during initialization and added to the project documentation and integrate it into the native document retrieval of each application (if that is possible, if not, ensure the project rules are used, and the appropriate mcp servers used for their appropriate function to enhance the performance of the coding assistant and reduce the back and forth in fixing mistakes that should have never been created if using a careful methodology.

Also, can you cross validate that the recommendations are based on the 3 provided repos located:

D:\Documents\GitHub\BMAD-METHOD 

D:\Documents\GitHub\spec-kit 

D:\Documents\GitHub\context-engineering-intro

Save all files here:

D:\Documents\GitHub\AgentDevFramework\

Let me ask a few clarifying questions to ensure I create exactly what you need:

Framework Priority: What aspects are most critical for your framework - rapid deployment speed, extensive customization options, or maximum performance optimization?
Tool-Specific Features: Do you need identical functionality across all tools (windsurf, cursor, vscode, etc.), or should the framework adapt to leverage each tool's unique capabilities?
Documentation Integration: For the interactive documentation parsing you mentioned, do you want this to automatically pull from specific sources (like official API docs), or should it prompt users to provide relevant docs during project initialization?

Once I understand these details, I'll dive deep into analyzing the BMAD-METHOD, spec-kit, and context-engineering-intro repositories to extract their best practices and create your optimized AgentDevFramework.

1. All options are possible
2. Ideally for all tools (assuming consistent support) but perhaps an option that allows the guided implementation for each tool leveraging each unique capabilities
3. I was thinking that the user might provide a documentation url, or derive urls extracted from some questions using something like cotext7 mcp or documentation urls. It is most likely the user will never have file documents to upload so lets focus entirely on aggregating online docs that can either be extracted through focused questions or provided directly by the user. Perhaps the first question could be: Do you have documentation URLs to provide for this project? If yes, we should allow user to enter one, add another or end list of docs. If no, the questionnaire could be triggered. I'm open to your ideas so don't take my words as absolute.