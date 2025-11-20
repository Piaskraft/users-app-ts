import inquirer from 'inquirer';
import consola from 'consola';

enum Action {
  List = 'list',
  Add = 'add',
  Remove = 'remove',
  Quit = 'quit',
}

enum MessageVariant {
  Success = 'success',
  Error = 'error',
  Info = 'info',
}

class Message {
  constructor(private content: string) {}

  public show(): void {
    console.log(this.content);
  }

  public capitalize(): void {
    if (!this.content) return;
    this.content =
      this.content.charAt(0).toUpperCase() +
      this.content.slice(1).toLowerCase();
  }

  public toUpperCase(): void {
    this.content = this.content.toUpperCase();
  }

  public toLowerCase(): void {
    this.content = this.content.toLowerCase();
  }

  public static showColorized(
    variant: MessageVariant,
    text: string
  ): void {
    switch (variant) {
      case MessageVariant.Success:
        consola.success(text);
        break;
      case MessageVariant.Error:
        consola.error(text);
        break;
      case MessageVariant.Info:
        consola.info(text);
        break;
    }
  }
}

type User = {
  name: string;
  age: number;
};

class UsersData {
  public data: User[] = [];

  public showAll(): void {
    if (this.data.length === 0) {
      Message.showColorized(MessageVariant.Info, 'No data...');
      return;
    }

    Message.showColorized(MessageVariant.Info, 'Users data');
    console.table(this.data);
  }

  public add(user: User): void {
    const { name, age } = user;

    const isNameValid =
      typeof name === 'string' && name.trim().length > 0;
    const isAgeValid =
      typeof age === 'number' && age > 0;

    if (!isNameValid || !isAgeValid) {
      Message.showColorized(
        MessageVariant.Error,
        'Wrong data!'
      );
      return;
    }

    this.data.push({ name, age });
    Message.showColorized(
      MessageVariant.Success,
      'User has been successfully added!'
    );
  }

  public remove(name: string): void {
    const index = this.data.findIndex(
      (user) => user.name === name
    );

    if (index === -1) {
      Message.showColorized(
        MessageVariant.Error,
        'User not found...'
      );
      return;
    }

    this.data.splice(index, 1);
    Message.showColorized(
      MessageVariant.Success,
      'User deleted!'
    );
  }
}

const users = new UsersData();

console.log('\n');
console.info('Welcome to the UsersApp!');
console.log('====================================');
Message.showColorized(MessageVariant.Info, 'Available actions');
console.log('\n');
console.log('list   – show all users');
console.log('add    – add new user to the list');
console.log('remove – remove user from the list');
console.log('quit   – quit the app');
console.log('\n');

type InquirerAnswers = {
  action: Action;
};

const startApp = () => {
  inquirer
    .prompt<InquirerAnswers>([
      {
        name: 'action',
        type: 'input',
        message: 'How can I help you?',
      },
    ])
    .then(async (answers) => {
      switch (answers.action) {
        case Action.List: {
          users.showAll();
          break;
        }
        case Action.Add: {
          const user = await inquirer.prompt<User>([
            {
              name: 'name',
              type: 'input',
              message: 'Enter name',
            },
            {
              name: 'age',
              type: 'number',
              message: 'Enter age',
            },
          ]);
          users.add(user);
          break;
        }
        case Action.Remove: {
          const { name } = await inquirer.prompt<{ name: string }>([
            {
              name: 'name',
              type: 'input',
              message: 'Enter name',
            },
          ]);
          users.remove(name);
          break;
        }
        case Action.Quit: {
          Message.showColorized(
            MessageVariant.Info,
            'Bye bye!'
          );
          return;
        }
        default: {
          Message.showColorized(
            MessageVariant.Error,
            'Command not found'
          );
        }
      }

      startApp();
    });
};

startApp();
