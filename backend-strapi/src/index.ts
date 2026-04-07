import type { Core } from '@strapi/strapi';

export default {
  register(/* { strapi }: { strapi: Core.Strapi } */) {},

  /**
   * Bootstrap: автоматически выдаём публичные права на чтение Category/Dish
   * и создание Reservation. Это убирает необходимость кликать в
   * Settings → Users & Permissions → Public после первого запуска.
   */
  async bootstrap({ strapi }: { strapi: Core.Strapi }) {
    const publicRole = await strapi.db
      .query('plugin::users-permissions.role')
      .findOne({ where: { type: 'public' } });

    if (!publicRole) {
      strapi.log.warn('[bootstrap] public role not found, skipping permissions setup');
      return;
    }

    const required: string[] = [
      'api::category.category.find',
      'api::category.category.findOne',
      'api::dish.dish.find',
      'api::dish.dish.findOne',
      'api::reservation.reservation.create',
    ];

    for (const action of required) {
      const existing = await strapi.db
        .query('plugin::users-permissions.permission')
        .findOne({ where: { action, role: publicRole.id } });

      if (!existing) {
        await strapi.db.query('plugin::users-permissions.permission').create({
          data: { action, role: publicRole.id },
        });
        strapi.log.info(`[bootstrap] +permission ${action}`);
      }
    }
  },
};
