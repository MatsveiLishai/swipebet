import { useDrag } from '@use-gesture/react';
import PropTypes from 'prop-types';
import React, { useMemo, memo } from 'react';
import { useSpring, animated } from 'react-spring';

const OnboardingAnimatedButtons = memo(
  ({ primaryLabel, secondaryLabel, onPrimarySwipe, onSecondarySwipe, primaryIcon, secondaryIcon }) => {
    const [
      {
        x: primaryX,
        scale: primaryScale,
        acceptedOpacity: primaryAcceptedOpacity,
        backgroundOpacity: primaryBackgroundOpacity,
      },
      primaryApi,
    ] = useSpring(() => ({
      x: 0,
      scale: 1,
      acceptedOpacity: 0,
      backgroundOpacity: 0,
    }));

    const bindPrimary = useDrag(
      ({ active, movement: [mx] }) => {
        // Ограничиваем движение только влево
        const movementX = mx < 0 ? mx : 0;

        // Если свайп влево достаточно сильный, выполняем действие
        if (!active && mx < -150) {
          // Показываем фон и текст "Accepted"
          primaryApi.start({
            acceptedOpacity: 1,
            backgroundOpacity: 1,
            immediate: true,
          });

          // Вызываем callback после небольшой задержки для визуального эффекта
          setTimeout(() => {
            onPrimarySwipe?.();
          }, 400);

          // Скрываем фон и текст после задержки
          setTimeout(() => {
            primaryApi.start({
              acceptedOpacity: 0,
              backgroundOpacity: 0,
            });
          }, 1000);
        }

        primaryApi.start({
          x: active ? movementX : 0,
          scale: active && mx < 0 ? 1.05 : 1,
          immediate: name => active && name === 'x',
          delay: !active ? 1200 : 0,
        });
      },
      {
        axis: 'x',
      }
    );

    // Анимация для правой кнопки (secondary) - тянется только вправо
    const [
      {
        x: secondaryX,
        scale: secondaryScale,
        acceptedOpacity: secondaryAcceptedOpacity,
        backgroundOpacity: secondaryBackgroundOpacity,
      },
      secondaryApi,
    ] = useSpring(() => ({
      x: 0,
      scale: 1,
      acceptedOpacity: 0,
      backgroundOpacity: 0,
    }));

    const bindSecondary = useDrag(
      ({ active, movement: [mx] }) => {
        // Ограничиваем движение только вправо
        const movementX = mx > 0 ? mx : 0;

        // Если свайп вправо достаточно сильный, выполняем действие
        if (!active && mx > 150) {
          // Показываем фон и текст "Accepted"
          secondaryApi.start({
            acceptedOpacity: 1,
            backgroundOpacity: 1,
            immediate: true,
          });

          // Вызываем callback после небольшой задержки для визуального эффекта
          setTimeout(() => {
            onSecondarySwipe?.();
          }, 400);

          // Скрываем фон и текст после задержки
          setTimeout(() => {
            secondaryApi.start({
              acceptedOpacity: 0,
              backgroundOpacity: 0,
            });
          }, 1000);
        }

        secondaryApi.start({
          x: active ? movementX : 0,
          scale: active && mx > 0 ? 1.05 : 1,
          immediate: name => active && name === 'x',
          delay: !active ? 1200 : 0,
        });
      },
      {
        axis: 'x',
      }
    );

    // Стили для анимированных кнопок
    const primaryButtonStyle = useMemo(
      () => ({
        x: primaryX,
        scale: primaryScale,
      }),
      [primaryX, primaryScale]
    );

    const secondaryButtonStyle = useMemo(
      () => ({
        x: secondaryX,
        scale: secondaryScale,
      }),
      [secondaryX, secondaryScale]
    );

    // Стили для фона - появляется только при успешном свайпе
    const primaryBackgroundStyle = useMemo(
      () => ({
        opacity: primaryBackgroundOpacity,
      }),
      [primaryBackgroundOpacity]
    );

    const secondaryBackgroundStyle = useMemo(
      () => ({
        opacity: secondaryBackgroundOpacity,
      }),
      [secondaryBackgroundOpacity]
    );

    // Стили для текста "Accepted"
    const primaryAcceptedStyle = useMemo(
      () => ({
        opacity: primaryAcceptedOpacity,
      }),
      [primaryAcceptedOpacity]
    );

    const secondaryAcceptedStyle = useMemo(
      () => ({
        opacity: secondaryAcceptedOpacity,
      }),
      [secondaryAcceptedOpacity]
    );

    return (
      <div className="sb-Slide__outcomes-container">
        <div className="sb-Slide__outcome-wrapper">
          <animated.div
            className="sb-Slide__outcome-background sb-Slide__outcome-background--primary"
            style={primaryBackgroundStyle}>
            <animated.div className="sb-Slide__outcome-accepted" style={primaryAcceptedStyle}>
              {primaryIcon || '✓'}
            </animated.div>
          </animated.div>
          <animated.div
            {...bindPrimary()}
            className="sb-Slide__outcome sb-Slide__outcome--primary"
            style={primaryButtonStyle}>
            <div className="sb-Slide__outcome-content">
              <div className="sb-Slide__outcome-name">{primaryLabel}</div>
            </div>
          </animated.div>
        </div>

        <div className="sb-Slide__outcome-wrapper">
          <animated.div
            className="sb-Slide__outcome-background sb-Slide__outcome-background--secondary"
            style={secondaryBackgroundStyle}>
            <animated.div className="sb-Slide__outcome-accepted" style={secondaryAcceptedStyle}>
              {secondaryIcon || '✓'}
            </animated.div>
          </animated.div>
          <animated.div
            {...bindSecondary()}
            className="sb-Slide__outcome sb-Slide__outcome--secondary"
            style={secondaryButtonStyle}>
            <div className="sb-Slide__outcome-content">
              <div className="sb-Slide__outcome-name">{secondaryLabel}</div>
            </div>
          </animated.div>
        </div>
      </div>
    );
  }
);

OnboardingAnimatedButtons.displayName = 'OnboardingAnimatedButtons';

OnboardingAnimatedButtons.propTypes = {
  primaryLabel: PropTypes.string.isRequired,
  secondaryLabel: PropTypes.string.isRequired,
  onPrimarySwipe: PropTypes.func,
  onSecondarySwipe: PropTypes.func,
  primaryIcon: PropTypes.string,
  secondaryIcon: PropTypes.string,
};

OnboardingAnimatedButtons.defaultProps = {
  onPrimarySwipe: undefined,
  onSecondarySwipe: undefined,
  primaryIcon: '✓',
  secondaryIcon: '✓',
};

export { OnboardingAnimatedButtons };
