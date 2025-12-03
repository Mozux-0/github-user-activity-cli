#!/usr/bin/env node

// commands
const HELP_COMMANDS = ['-h', '--help'];

// variables
const userInput = process.argv[2];

// initial checks
if (!userInput || HELP_COMMANDS.includes(userInput)) {
  console.log(`
    Usage: github-activity <username>

    A CLI application built manually to output the user's github activity

    Options:
      -h, --help              display help for command
  `);
  process.exit(0);
};

// main function
async function main () {
  try {
    const userResponse = await fetch(`https://api.github.com/users/${ username }`, {
      headers: {
        'User-Agent': 'github-activity-cli'
      }
    });

    if (userResponse.status === 200) {
      const activityRes = await fetch(`https://api.github.com/users/${ username }/events/public`);

      if (activityRes.status === 200) {
        const userActivity = await activityRes.json();

        userActivity.forEach((item) => {
          switch (item.type) {
            case 'CreateEvent':
              console.log(`Created ${ item.payload.ref_type } ${ item.payload.ref } in ${ item.repo.name }`);
              break;
            case 'DeleteEvent':
              console.log(`Deleted ${ item.payload.ref_type } ${ item.payload.ref } in ${ item.repo.name }`);
              break;
            case 'WatchEvent':
              console.log(`Starred ${ item.repo.name }`);
              break;
            case 'IssuesEvent':
              console.log(`${ item.payload.action } an issue in ${ item.repo.name }`);
              break;
            case 'IssueCommentEvent':
              console.log(`${ item.payload.action } a comment on an issue in ${ item.repo.name }`);
              break;
            case 'PushEvent':
              console.log(`Pushed a commit to ${ item.repo.name }`);
              break;
            case 'ForkEvent':
              console.log(`Forked ${ item.repo.name }`);
              break;
            case 'PullRequestEvent':
              console.log(`${ item.payload.action } a pull request in ${ item.repo.name }`);
              break;
            default:
              console.log(`Performed ${item.type} in ${item.repo.name}`);
          };
        });
        process.exit(0);
      };

      console.log(`Unable to fetch the activity for ${ username }`);
      process.exit(1);
    } else if (userRes.status === 403) {
      console.log('Rate limit exceeded, try again later');
      process.exit(1);
    };

    console.log(`Unable to find Github username ${ username }`);
    process.exit(1);
  } catch (err) {
    console.log(`Error: ${ err.message }`);
    process.exit(1);
  };
};

// check, validate username
const username = userInput;

if (!userInput) {
  console.log('Enter your username using the command: github-activity <username>');
  process.exit(1);
};

main();