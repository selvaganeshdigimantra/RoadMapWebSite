import React from 'react';
import {BottomSheetModal} from '@gorhom/bottom-sheet';

type CustomBottomSheetModalProps = {
  bottomSheetRef: React.RefObject<BottomSheetModal>;
  index?: number;
  snapPoints: string[];
  handleComponent: () => React.ReactNode;
  backdropComponent: () => React.ReactNode;
  backgroundComponent: () => React.ReactNode;
  onDismiss: () => void;
  enablePanDownToClose?: boolean;
  enableOverDrag?: boolean;
  handleHeight?: number;
  animateOnMount?: boolean;
};

export const CustomBottomSheetModal = ({
  children,
  ...props
}: CustomBottomSheetModalProps & {children: React.ReactNode}) => {
  return (
    <BottomSheetModal
      ref={props.bottomSheetRef}
      index={props.index ?? 0}
      snapPoints={props.snapPoints}
      handleComponent={props.handleComponent}
      backdropComponent={props.backdropComponent}
      backgroundComponent={props.backgroundComponent}
      enablePanDownToClose={props.enablePanDownToClose ?? true}
      enableOverDrag={props.enableOverDrag ?? false}
      handleHeight={props.handleHeight}
      animateOnMount={props.animateOnMount ?? true}
      onDismiss={props.onDismiss}>
      {children}
    </BottomSheetModal>
  );
};

export default CustomBottomSheetModal;
