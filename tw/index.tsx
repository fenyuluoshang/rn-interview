import { Link as RouterLink } from 'expo-router';
import type { ComponentProps } from 'react';
import { forwardRef } from 'react';
import { useCssElement } from 'react-native-css';
import {
  KeyboardAvoidingView as RNKeyboardAvoidingView,
  Pressable as RNPressable,
  ScrollView as RNScrollView,
  Text as RNText,
  TextInput as RNTextInput,
  View as RNView,
} from 'react-native';

type ClassNameProps = {
  className?: string;
};

export const View = (props: ComponentProps<typeof RNView> & ClassNameProps) =>
  useCssElement(RNView, props, { className: 'style' });
View.displayName = 'CSS(View)';

export const Text = (props: ComponentProps<typeof RNText> & ClassNameProps) =>
  useCssElement(RNText, props, { className: 'style' });
Text.displayName = 'CSS(Text)';

export const Pressable = (props: ComponentProps<typeof RNPressable> & ClassNameProps) =>
  useCssElement(RNPressable, props, { className: 'style' });
Pressable.displayName = 'CSS(Pressable)';

export const TextInput = forwardRef<
  RNTextInput,
  ComponentProps<typeof RNTextInput> & ClassNameProps
>((props, ref) => useCssElement(RNTextInput, { ...props, ref }, { className: 'style' }));
TextInput.displayName = 'CSS(TextInput)';

export const KeyboardAvoidingView = (
  props: ComponentProps<typeof RNKeyboardAvoidingView> & ClassNameProps
) => useCssElement(RNKeyboardAvoidingView, props, { className: 'style' });
KeyboardAvoidingView.displayName = 'CSS(KeyboardAvoidingView)';

export const ScrollView = forwardRef<
  RNScrollView,
  ComponentProps<typeof RNScrollView> &
    ClassNameProps & {
      contentContainerClassName?: string;
    }
>((props, ref) =>
  useCssElement(RNScrollView, { ...props, ref }, {
    className: 'style',
    contentContainerClassName: 'contentContainerStyle',
  })
);
ScrollView.displayName = 'CSS(ScrollView)';

export const Link = (
  props: ComponentProps<typeof RouterLink> & ClassNameProps
) => useCssElement(RouterLink, props, { className: 'style' });
Link.displayName = 'CSS(Link)';
Link.Trigger = RouterLink.Trigger;
Link.Menu = RouterLink.Menu;
Link.MenuAction = RouterLink.MenuAction;
Link.Preview = RouterLink.Preview;
