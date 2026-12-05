import { Column, Entity, Index, PrimaryGeneratedColumn } from 'typeorm';

@Entity('user_entity')
@Index('UQ_user_entity_email_lower', { synchronize: false })
export class UserEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column({ unique: true })
  email: string;

  @Column({ type: 'varchar', nullable: true })
  password: string | null;

  @Column({ default: 'USER' })
  role: string;

  @Column()
  provider: string;
}
