import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { UiButton, UiIconButton } from './button';
import { UiIcon } from './icons';
import {
  UiAvatar,
  UiAvatarGroup,
  UiCallout,
  UiCheckbox,
  UiEyebrow,
  UiField,
  UiProgress,
  UiRule,
  UiStatusDot,
  UiTag,
  UiTier,
} from './primitives';
import {
  UiAlign,
  UiChip,
  UiChipGroup,
  UiList,
  UiSegment,
  UiSegmented,
  UiTab,
  UiTable,
  UiTabs,
  UiToastAction,
} from './controls';
import {
  UiAppTile,
  UiFeedItem,
  UiLayout,
  UiMemberCard,
  UiPageHeader,
  UiPanel,
  UiStat,
} from './composites';
import {
  Notifications,
  UiAccountMenu,
  UiAnnouncementBar,
  UiAppLauncher,
  UiBreadcrumb,
  UiMenuItem,
  UiNavbar,
  UiNotificationsMenu,
  UiPopover,
  UiPopoverPanel,
  UiPopoverTrigger,
  UiSearchButton,
  UiSidebar,
  UiSidebarItem,
  UiStatusPill,
  UiThemeToggle,
} from './shell';
import { UiCommandPalette, UiDrawer, UiModal, UiToastOutlet } from './overlays';
import { UiSignature } from './signature';

const UI = [
  UiButton,
  UiIconButton,
  UiIcon,
  UiTag,
  UiTier,
  UiAvatar,
  UiAvatarGroup,
  UiStatusDot,
  UiEyebrow,
  UiRule,
  UiProgress,
  UiCheckbox,
  UiField,
  UiSignature,
  UiCallout,
  UiChipGroup,
  UiChip,
  UiSegmented,
  UiSegment,
  UiTabs,
  UiTab,
  UiTable,
  UiAlign,
  UiList,
  UiToastAction,
  UiPageHeader,
  UiPanel,
  UiLayout,
  UiAppTile,
  UiMemberCard,
  UiStat,
  UiFeedItem,
  UiPopover,
  UiPopoverTrigger,
  UiPopoverPanel,
  UiMenuItem,
  UiAnnouncementBar,
  UiNavbar,
  UiBreadcrumb,
  UiSearchButton,
  UiStatusPill,
  UiAppLauncher,
  UiThemeToggle,
  UiNotificationsMenu,
  UiAccountMenu,
  UiSidebar,
  UiSidebarItem,
  UiModal,
  UiCommandPalette,
  UiDrawer,
  UiToastOutlet,
];

@NgModule({
  declarations: UI,
  imports: [CommonModule, RouterModule],
  exports: UI,
})
export class UiModule {}

export { Notifications };
