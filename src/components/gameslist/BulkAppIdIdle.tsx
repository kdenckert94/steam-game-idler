import type { ReactElement } from 'react'

import { Button, cn, TextArea } from '@heroui/react'
import { useTranslation } from 'react-i18next'
import { TbPlayerStopFilled } from 'react-icons/tb'

import { useStateContext } from '@/components/contexts/StateContext'
import { startIdle, stopIdle } from "@/utils/idle";

export default function BulkAppIdIdle(): ReactElement {
  const { t } = useTranslation()
  const { sidebarCollapsed, transitionDuration } = useStateContext()
  let appIds = ""

  const handleStopIdleAll = async (): Promise<void> => {
    // stopIdle for each comma separated app id from text area
    const appIdsList = appIds.split(',')

    appIdsList.forEach((appId) => {
      const trimmedAppId = appId.trim();
      stopIdle(Number(trimmedAppId), trimmedAppId)
    })
  }
  const handleStartIdleAll = async (): Promise<void> => {
    // startIdle for each comma separated app id from text area
    const appIdsList = appIds.split(',')

    appIdsList.forEach((appId) => {
      const trimmedAppId = appId.trim();
      startIdle(Number(trimmedAppId), trimmedAppId)
    })
  }

  return (
    <div
      className={cn(
        'min-h-calc max-h-calc overflow-y-auto overflow-x-hidden mt-9 ease-in-out',
        sidebarCollapsed ? 'w-[calc(100vw-56px)]' : 'w-[calc(100vw-250px)]',
      )}
      style={{
        transitionDuration,
        transitionProperty: 'min-width, max-width',
      }}
    >
      <div className={cn('w-[calc(100vw-236px)] z-50 pl-6 pt-2 rounded-tl-xl')}>
        <div className='flex justify-between items-center pb-3'>
          <div className='flex flex-col justify-center select-none'>
            <p className='text-3xl font-black'>{t('idlingGames.title')}</p>
            <div className='flex gap-1'>
              <p className='text-xs text-altwhite my-2'>{t('idlingGames.subtitle')}</p>
            </div>

            <TextArea
              autoFocus
              placeholder={t('customLists.manualAdd.gameName')}
              value={appIds}
              classNames={{
                inputWrapper: cn(
                  'bg-input data-[hover=true]:!bg-inputhover',
                  'group-data-[focus-within=true]:!bg-inputhover',
                  'group-data-[focus-visible=true]:ring-transparent',
                  'group-data-[focus-visible=true]:ring-offset-transparent',
                ),
                input: ['!text-content placeholder:text-altwhite/50'],
              }}
              onChange={e => appIds = e}
            />

            <div className='flex items-center gap-2 mt-1'>
              <Button
                radius='full'
                className='font-bold'
                color='success'
                startContent={<TbPlayerStopFilled fontSize={20} />}
                onPress={handleStartIdleAll}
              >
                {t('proMode.modal.getStarted')}
              </Button>
            </div>

            <div className='flex items-center gap-2 mt-1'>
              <Button
                radius='full'
                className='font-bold'
                color='danger'
                startContent={<TbPlayerStopFilled fontSize={20} />}
                onPress={handleStopIdleAll}
              >
                {t('idlingGames.stopAll')}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
