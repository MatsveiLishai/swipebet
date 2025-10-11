import { getCustomPageConfig } from '@sportsbook/common/server/utils/cms';
import { withSanitizedProps } from '@sportsbook/common/utils/sanitize';

export const getServerSideProps = withSanitizedProps(async ({ resolvedUrl, params }) => {
  const pageConfig = await getCustomPageConfig({ url: resolvedUrl, locale: params.locale });

  return {
    props: {
      pageConfig,
      isCustomPage: true,
      isWithFooter: false,
      isWithHeader: false,
      isWithSideMenu: false,
    },
  };
});
