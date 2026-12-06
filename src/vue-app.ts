import type { App } from 'vue';
import Antd, { ConfigProvider } from 'antdv-next';

ConfigProvider.config({
  theme: {
    token: {
      borderRadius: 0,
      borderRadiusLG: 0,
      borderRadiusSM: 0,
      borderRadiusXS: 0,
      borderRadiusOuter: 0,
    },
  },
});

export default (app: App) => {
  app.use(Antd);
};
