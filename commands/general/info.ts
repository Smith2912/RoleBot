import {
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
  ChatInputCommandInteraction,
  Colors,
  EmbedBuilder,
} from 'discord.js';
import { AVATAR_URL, BOT_NAME, INVITE_URL, SUPPORT_URL, VOTE_URL } from '../../src/vars';
import { SlashCommand } from '../command';

export class InfoBaseCommand extends SlashCommand {
  constructor() {
    super('info', `${BOT_NAME}'s invite, ping, etc.`);
  }

  buttons = () => {
    const buttons = [
      new ButtonBuilder()
        .setLabel('Invite')
        .setURL(INVITE_URL)
        .setStyle(ButtonStyle.Link),
      new ButtonBuilder()
        .setLabel('Support')
        .setURL(SUPPORT_URL)
        .setStyle(ButtonStyle.Link),
    ];

    if (VOTE_URL) {
      buttons.splice(
        1,
        0,
        new ButtonBuilder()
          .setLabel('Vote')
          .setURL(VOTE_URL)
          .setStyle(ButtonStyle.Link),
      );
    }

    return new ActionRowBuilder<ButtonBuilder>().addComponents(...buttons);
  };

  execute = async (interaction: ChatInputCommandInteraction) => {
    const embed = new EmbedBuilder();
    const [size, memberCount] = await Promise.all([
      interaction.client.shard?.fetchClientValues('guilds.cache.size'),
      interaction.client.shard?.broadcastEval((c) =>
        c.guilds.cache.reduce((acc, guild) => acc + guild.memberCount, 0),
      ),
    ]);

    const buttons = this.buttons();

    const ping = Math.floor(interaction.client.ws.ping);

    // Assume "good" ping.
    let emoji = '🟢'
    if (ping > 125) emoji = '🟡';
    if (ping > 250) emoji = '🔴';

    embed
      .setTitle('General Info')
      .setColor(Colors.Blurple)
      .addFields(
        {
          name: '🫂 Shard ID',
          value: `This servers shard is ${interaction.guild?.shardId}`,
        },
        {
          name: '🫂 Server count',
          value: `${BOT_NAME} is in ${(size as number[]).reduce<number>((a, b) => a + Number(b), 0)} servers.`,
        },
        {
          name: '🫂 Total Member count',
          value: `${BOT_NAME} has ${memberCount?.reduce<number>(
            (acc, memberCount) => acc + Number(memberCount),
            0,
          )} current users.`,
        },
        {
          name: `${emoji} Ping`,
          value: `${BOT_NAME}'s ping is ${ping}ms.`,
        },
      );

    if (AVATAR_URL) {
      embed.setThumbnail(AVATAR_URL);
    }

    interaction
      .reply({
        embeds: [embed],
        components: [buttons],
      })
      .catch((e) =>
        this.log.error(`Interaction failed.\n${e}`, interaction.guildId),
      );
  };
}
