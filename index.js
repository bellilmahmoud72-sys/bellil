const { Client, GatewayIntentBits, REST, Routes, SlashCommandBuilder } = require('discord.js');

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
        GatewayIntentBits.GuildMembers,
    ]
});

// 1. تعريف أوامر السلاش (Slash Commands)
const commands = [
    new SlashCommandBuilder()
        .setName('ping')
        .setDescription('يختبر استجابة البوت'),
    new SlashCommandBuilder()
        .setName('مساعدة')
        .setDescription('يعطيك قائمة الأوامر المتاحة في البوت'),
    new SlashCommandBuilder()
        .setName('اعلان')
        .setDescription('ينشر إعلان في السيرفر')
        .addStringOption(option => 
            option.setName('الرسالة')
                .setDescription('اكتب نص الإعلان هنا')
                .setRequired(true))
].map(command => command.toJSON());

const TOKEN = 'حط_التوكين_متاعك_هنا';

// 2. تسجيل الأوامر عند تشغيل البوت
client.once('ready', async () => {
    console.log(`✅ البوت شغال باسم: ${client.user.tag}`);

    const rest = new REST({ version: '10' }).setToken(TOKEN);
    try {
        console.log('⏳ جاري تسجيل أوامر الـ Slash (/)...');
        await rest.put(
            Routes.applicationCommands(client.user.id),
            { body: commands },
        );
        console.log('🎉 تم تسجيل جميع الأوامر بنجاح!');
    } catch (error) {
        console.error('❌ حدث خطأ أثناء تسجيل الأوامر:', error);
    }
});

// 3. التفاعل مع أزرار الـ Slash (/)
client.on('interactionCreate', async interaction => {
    if (!interaction.isChatInputCommand()) return;

    const { commandName } = interaction;

    if (commandName === 'ping') {
        await interaction.reply('Pong! 🏓 البوت شغال وسريع!');
    } 
    else if (commandName === 'مساعدة') {
        await interaction.reply('🤖 **قائمة أوامر البوت:**\n• `/ping` : اختبار استجابة البوت\n• `/مساعدة` : عرض هذه القائمة\n• `/اعلان [الرسالة]` : نشر إعلان في السيرفر');
    }
    else if (commandName === 'اعلان') {
        const messageText = interaction.options.getString('الرسالة');
        await interaction.reply({ content: '✅ تم نشر الإعلان بنجاح!', ephemeral: true });
        await interaction.channel.send(`📢 **إعلان هام:**\n\n${messageText}`);
    }
});

client.login('MTQyODAyMzYwNDQxODk2OTY5Mw.GN7B5n.smiuW_ybyn-LGr94VkSWhfPQgn681flRhbvwR8');