require('dotenv').config();
const { Client, GatewayIntentBits } = require('discord.js');

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
    ]
});

client.once('ready', () => {
    console.log(`[SISTEMA] Bot logado com sucesso como: ${client.user.tag}`);
    console.log(`[SISTEMA] A instância está rodando perfeitamente!`);
});

client.on('messageCreate', (message) => {
    if (message.author.bot) return;

    if (message.content === '!ping') {
        const ping = Date.now() - message.createdTimestamp;
        message.reply(`Pong! 🏓 A hospedagem tá voando. Latência: ${ping}ms.`);
    }
});

client.login(process.env.DISCORD_TOKEN);